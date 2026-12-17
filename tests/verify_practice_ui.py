"""Exercise real compiled WXML and API on a loopback-only temporary gateway. Never claim a user's gift."""
from pathlib import Path
import socket,threading,time,subprocess,os,sys,tempfile,logging

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
logging.getLogger("streamlit").setLevel(logging.ERROR)
import uvicorn
from mobile_gateway import create_app
from src.mobile import MobileService
from src.data_manager import DataManager
from tests.identity_support import authenticated_gateway
import json

with tempfile.TemporaryDirectory(dir=os.environ.get('AEGIS_TEMP') or None) as tmp:
    service=MobileService(lambda:DataManager(data_dir=Path(tmp)))
    access,account=authenticated_gateway(tmp,service)
    app=create_app(access=access)
    with socket.socket() as sock:
        sock.bind(('127.0.0.1',0))
        port=sock.getsockname()[1]
        server=uvicorn.Server(uvicorn.Config(app,log_level='error',access_log=False,proxy_headers=False))
        t=threading.Thread(target=server.run,kwargs={'sockets':[sock]},daemon=True)
        t.start()
        try:
            for i in range(120):
                if server.started:break
                time.sleep(.05)
            if not server.started:raise RuntimeError("test gateway not started")
            env=dict(os.environ,AEGIS_DEMO_URL=f'http://127.0.0.1:{port}',AEGIS_TEST_ACCOUNT=json.dumps(account))
            subprocess.run(['node',str(ROOT/'tests/practice_ui.cjs')],cwd=ROOT,env=env,check=True)
            a=service.request('paperState',{})['account']
            assert a['active'] and a['cash']>=0 and a['revision']==6 and a['gift']==1000
            assert sum(x['side']=='gift' for x in a['history'])==1
        finally:
            server.should_exit=True
            t.join(5)
            service.feed.close()
