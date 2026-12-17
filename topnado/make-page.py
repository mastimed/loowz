from pathlib import Path
import base64
def asset(mime,path):
 return "data:"+mime+";base64,"+base64.b64encode(Path(path).read_bytes()).decode()
s=Path('page.template').read_text()
s=s.replace('@policy',Path('Topnado-privacy.html').read_text().replace('It takes precedence over general statements on this page about offline games. ','').replace('Cloud Code and Leaderboards process matches and rankings.','Cloud Code and Cloud Save process matches and rankings.'))
s=s.replace('@license',Path('../../../Assets/Fonts/Anton OFL.txt').read_text().replace('--','–')).replace('url(@font)','url('+asset('font/ttf','../../../Assets/Fonts/Anton.ttf')+')')
for k in ['logo','icon','1','2','3','4']:s=s.replace('@'+k,asset('image/webp','parts/'+k+'.webp'))
Path('Web/Topnado.html').write_text(s.replace('@movie','topnado.mp4'))
Path('Topnado.html').write_text(s.replace('@movie',asset('video/mp4','Web/topnado.mp4')))
