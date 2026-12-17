"""不依赖外网的任务去重、失败处理和时效测试。"""
import unittest
from threading import Event, Thread
from unittest.mock import Mock, patch

from src.feeds import FeedJobs
from src.data_manager import FX_PAIRS


class FeedTests(unittest.TestCase):
    def setUp(self):
        self.dm = Mock()
        self.dm.cfg = {"universe": [{"symbol": "513100.SH", "check_premium": True}]}
        self.dm.all_assets = self.dm.cfg["universe"]
        self.dm.fx_pairs = FX_PAIRS
        self.dm.get_live_qdii_premiums.return_value = {"513100.SH": .011}
        self.dm.premium_error = ""
        self.jobs = FeedJobs()
        self.workers = []

        def make_thread(**kwargs):
            t = Thread(**kwargs)
            self.workers.append(t)
            return t

        self.enterContext(patch("src.feeds.Thread", side_effect=make_thread))

    def join(self):
        for thread in self.workers:
            thread.join(timeout=4)
            self.assertFalse(thread.is_alive(), "后台任务未退出")

    def test_parallel_sync_uses_one_writer_and_reports_partial_error(self):
        active, release = Event(), Event()

        def sync(progress):
            progress(1, 3, "已更新汇率")
            active.set()
            release.wait(timeout=4)
            return ["✓ USD", "✓ HKD", "失败"]

        self.dm.update_all_data.side_effect = sync
        first = self.jobs.start(self.dm, "sync")
        try:
            self.assertTrue(active.wait(timeout=3))
            again = self.jobs.start(self.dm, "sync", force=True)
            self.assertEqual(first["id"], again["id"])
            snap = self.jobs.snapshot()
            self.assertTrue(snap["jobs"]["sync"]["busy"])
            self.assertEqual(snap["jobs"]["sync"]["done"], 1)
            snap["jobs"]["sync"]["done"] = 99
            self.assertEqual(self.jobs.snapshot()["jobs"]["sync"]["done"], 1)
        finally:
            release.set()
            self.join()
        result = self.jobs.snapshot()["jobs"]["sync"]
        self.assertIn("2/3", result["error"])
        self.assertFalse(result["busy"])
        self.dm.update_all_data.assert_called_once()

    def test_quote_cache_and_source_failure_drop_previous_value(self):
        original = self.jobs.start(self.dm, "quotes")
        self.join()
        self.assertEqual(self.jobs.snapshot()["quotes"]["513100.SH"], .011)
        self.assertEqual(self.jobs.start(self.dm, "quotes")["id"], original["id"])
        self.dm.get_live_qdii_premiums.side_effect = TimeoutError("报价超时")
        new = self.jobs.start(self.dm, "quotes", force=True)
        self.join()
        self.assertNotEqual(original["id"], new["id"])
        result = self.jobs.snapshot()
        self.assertIsNone(result["quotes"]["513100.SH"])
        self.assertIn("报价超时", result["jobs"]["quotes"]["error"])

    def test_quote_pool_change_invalidates_cache_and_index_is_independent(self):
        original = self.jobs.start(self.dm, "quotes")
        self.join()
        self.dm.cfg["universe"] = [{"symbol": "513180.SH", "check_premium": True}]
        self.dm.get_live_qdii_premiums.return_value = {"513180.SH": .007}
        next_job = self.jobs.start(self.dm, "quotes")
        self.dm.load_ndx_history.return_value = (None, "指数缓存已过期")
        self.jobs.start(self.dm, "index")
        self.join()
        self.assertNotEqual(next_job["id"], original["id"])
        self.assertEqual(self.jobs.snapshot()["quotes"], {"513180.SH": .007})
        self.assertEqual(self.jobs.snapshot()["jobs"]["index"]["error"], "指数缓存已过期")
        with self.assertRaises(ValueError):
            self.jobs.start(self.dm, "invalid")


if __name__ == "__main__":
    unittest.main()
