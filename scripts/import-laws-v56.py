"""Reproduce V56 references from local primary-source collection in /tmp/rota-v56-sources.
Snapshots are dated 2026-12-02; this script never asserts a fresh consultation.
Federal extraction shares the V52 parser. Municipal excerpts are explicitly partial.
"""
import importlib.util,json,re,hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
CACHE=Path('/tmp/rota-v56-sources')
spec=importlib.util.spec_from_file_location('v52',ROOT/'scripts/import-laws-v52.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
urls={
'CPP':'https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-3689-3-outubro-1941-322206-normaatualizada-pe.html',
'L8069':'https://www2.camara.leg.br/legin/fed/lei/1990/lei-8069-13-julho-1990-372211-normaatualizada-pl.html',
'L9099':'https://www2.camara.leg.br/legin/fed/lei/1995/lei-9099-26-setembro-1995-348608-normaatualizada-pl.html',
'L7960':'https://www2.camara.leg.br/legin/fed/lei/1989/lei-7960-21-dezembro-1989-365581-normaatualizada-pl.html',
'CADH':'https://www2.camara.leg.br/legin/fed/decret/1992/decreto-678-6-novembro-1992-449028-publicacaooriginal-1-pe.html',
'DUDH':'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos'}
previous=json.loads((ROOT/'scripts/laws-v56-sources.json').read_text())
local_files={'CPP':'CPP.html','L8069':'ECA.html','L9099':'L9099.html','L7960':'P7960.html','CADH':'CADH.html','DUDH':'DUDH.html','MANDELA':'MANDELA.pdf','LOMPHB':'source-9.pdf','M1989':'source-6.pdf','M053':'source-5.pdf','M096':'source-7.pdf','M023':'LC023.pdf','M010':'source-1.pdf','M020':'source-3.pdf'}
for key,file in local_files.items():
 if hashlib.sha256((CACHE/file).read_bytes()).hexdigest()!=previous[key]['sha256']:
  raise ValueError(key+': arquivo local difere da coleta registrada; exige nova conferência e novo manifesto')
manifest={};bundle={}
def norm(key,title,url,articles,kind='article',origin='Câmara dos Deputados — fonte oficial'):
 bundle[key]={'title':title,'source':url,'kind':kind,'origin':origin,'retrieved':'2026-12-02','articles':{str(k):{'title':('Artigo ' if key in ['CADH','DUDH'] else 'Art. ')+str(k),'text':v,'retrieved':'2026-12-02','origin':origin,'updateSource':url} for k,v in articles.items()}}
def html(key,name):
 b=(CACHE/(name+'.html')).read_bytes();manifest[key]={'url':urls[key],'retrieved':'2026-12-02','sha256':hashlib.sha256(b).hexdigest()};return b.decode('utf-8')
for key,name,scope in [('CPP','CPP',list(range(240,251))+list(range(301,317))),('L8069','ECA',list(range(171,179))),('L9099','L9099',[61]+list(range(69,77))),('L7960','P7960',[1,2,3,5])]:
 m.selected=lambda law,a,scope=scope:int(a.split('-')[0]) in scope
 arts=m.extract_articles(html(key,name),key,[str(i) for i in scope]);norm(key,{'CPP':'Código de Processo Penal','L8069':'Estatuto da Criança e do Adolescente','L9099':'Lei nº 9.099/1995','L7960':'Lei nº 7.960/1989'}[key],urls[key],arts)
 manifest[key]['articles']=list(arts)
for key,scope in [('CADH',list(range(1,30))+[33,41,44,46,61,62,64]),('DUDH',list(range(1,31)))]:
 p=m.Paragraphs();p.feed(html(key,key));p.flush();arts={};current=None
 for para in p.parts:
  match=re.fullmatch(r'ARTIGO\s+(\d+)',para,re.I)
  if match:current=match[1];arts.setdefault(current,[])
  elif current:
   if key=='DUDH' and current=='30' and arts[current]:break
   if re.match(r'^(CAP[IÍ]TULO|PARTE\s+[IVX])',para):current=None
   else:arts[current].append(para)
 norm(key,'Convenção Americana de Direitos Humanos' if key=='CADH' else 'Declaração Universal dos Direitos Humanos',urls[key],{str(i):'\n\n'.join(arts[str(i)]) for i in scope},origin='Câmara — decreto e anexo' if key=='CADH' else 'UNICEF Brasil — declaração de 1948')
 manifest[key]['articles']=[str(i) for i in scope]
# Selected Mandela rules from the Portuguese UNODC PDF (hyphenated line endings rejoined).
u='https://www.unodc.org/documents/justice-and-prison-reform/Nelson_Mandela_Rules-P-ebook.pdf'
t=(CACHE/'MANDELA.txt').read_text();arts={}
for n in [1,2,24,43,44,45,47,48]:
 match=re.search(r'(?m)^Regra '+str(n)+r'\s*\n(.*?)(?=^Regra \d+\s*$)',t,re.S)
 assert match,n
 text=re.sub(r'-\n(?=[a-zà-ú])','',match[1]);text=re.sub(r'\n(?:\s*\d+\s*\n)+','\n',text);text=re.sub(r'(?<!\n)\n(?!\n)',' ',text).strip();arts[str(n)]=text
norm('MANDELA','Regras de Mandela — seleção de regras',u,arts,'other','UNODC — tradução em português');
for n,a in bundle['MANDELA']['articles'].items():a['title']='Regra '+n
manifest['MANDELA']={'url':u,'sha256':hashlib.sha256((CACHE/'MANDELA.pdf').read_bytes()).hexdigest(),'retrieved':'2026-12-02','articles':list(arts)}
# Short primary-source excerpts; deliberately not labelled integral articles or consolidated laws.
base='https://anexos-r2.selecao.net.br/uploads/797/concursos/190/anexos/'
municipal={
'LOMPHB':('Lei Orgânica — trechos selecionados','https://www.parnaiba.pi.leg.br/wp-content/uploads/2025/06/LEI-ORGANICA-CONSOLIDADA-em-15-10-2024.pdf','source-9.pdf',{
'1':'Art. 1° O Município de Parnaíba, unidade do Estado do Piauí, pessoa jurídica de direito público, no uso de sua autonomia política, administrativa e financeira reger-se-á por esta Lei Orgânica, votada e aprovada pela Câmara Municipal, observando as disposições contidas na Constituição Federal e na Constituição Estadual.',
'2':'Art. 2° A soberania popular será exercida, nos termos da lei, mediante:\nI – sufrágio universal para a escolha dos representantes políticos;\nII – iniciativa popular no processo legislativo;\nIII – participação popular nas decisões do Município;\nIV – ação fiscalizadora da administração pública.',
'3':'Art. 3º O governo municipal é exercido pela Câmara Municipal para as funções legislativas e pelo Prefeito Municipal para as funções executivas.\nParágrafo único. O Município terá como símbolos a Bandeira, o Hino e o Brasão, instituídos em lei.',
'4p3':'§ 3º O dia 14 de agosto é considerado a data magna do Município de Parnaíba.',
'10':'Art. 10. São assegurados a todos, independentemente do pagamento de taxas:\nI – o direito de tomar conhecimento de informações a seu respeito, que constarem nos registros ou cadastros de órgãos municipais;\nII – o direito de petição e representação aos Poderes Públicos Municipais em defesa de direitos ou contra ilegalidade ou abuso do poder;\nIII – a obtenção de certidões em repartições públicas municipais para defesa de direitos e esclarecimento de situações de interesse pessoal.\nParágrafo único. Ninguém será prejudicado ou, de qualquer forma, discriminado pelo fato de litigar com órgão municipal, no âmbito administrativo ou judicial.',
'11I':'I – legislar sobre assuntos de interesse local;',
'13':'Art. 13. Ao Município compete suplementar a legislação federal e a estadual no que couber e, ainda, quando houver o seu peculiar interesse, visando adaptá-la à realidade local.',
'71I':'I – exercer a direção superior da Administração Pública Municipal, auxiliado pelos Secretários Municipais, Presidentes ou Diretores de Autarquia, Empresa Pública e Fundações;',
'76':'Art. 76. A administração pública direta, indireta de qualquer dos Poderes do Município, atenderá aos princípios de legalidade, impessoalidade, moralidade, publicidade, eficiência e, também, ao seguinte:',
'85':'Art. 85. Somente por lei específica poderá ser criada Autarquia e autorizada à instituição de Empresa Pública, de Sociedade de Economia Mista e de Fundação, cabendo a Lei Complementar, neste último caso, definir as áreas de sua atuação.',
'86':'Art. 86. O Município, no âmbito de sua competência, instituirá regime jurídico único e planos de carreira para os servidores da administração direta, das autarquias e das fundações públicas, atendendo aos princípios das Constituições Federal e Estadual.'}),
'M1989':('Lei nº 1.989/2003 — trechos selecionados',base+'5afae04d-705c-443a-8bac-593081df2ddc.pdf','source-6.pdf',{
'28p':'Parágrafo Único - De conformidade com o Inciso IV - art. 63 do Autógrafo de Lei Nº 475 de 28 de maio de 2003, será concedida gratificação de risco de vida equivalente a 40% (quarenta por cento) do vencimento básico do cargo efetivo, aos integrantes da Guarda Civil Municipal, quando no exercício pleno de sua função de policiamento auxiliar ostensivo.',
'29':'Art. 29 - O trabalho de rotina, quando possível e viável, será exercido em turnos de 06(seis) horas, assim compreendidos:\nI - 1º Turno: das 24 (vinte e quatro) às 06 (seis) horas;\nII - 2º Turno: das 06(seis) às 12(doze) horas;\nIII - 3º Turno: das 12(doze) às 18(dezoito) horas;\nIV - 4º Turno: das 18(dezoito) às 24(vinte e quatro) horas;\nParágrafo Único - Poderá o comandante adotar outra forma de escala, obedecendo aos limites da carga horária e condições de trabalho.',
'30':'Art. 30 - O trabalho poderá ser realizado em turnos de 24(vinte e quatro) horas, ininterruptas, com direito à folga de 48(quarenta e oito) horas.\nParágrafo Único - Fica a critério do Comandante a utilização da escala de24(vinte e quatro) horas, também podendo fazer escala mista, ou seja, turnos de 24(vinte e quatro) horas de acordo com o regime de trabalho objeto desta Lei.',
'31':'Art. 31 - As atividades especiais, por determinação superior, poderão ser exercidas em qualquer ocasião e a qualquer hora, e a ele só não estarão sujeitos os que se encontrarem, regularmente, licenciados.',
'34':'Art. 34 - Além dos deveres e proibições apresentados no Título IV, Capítulo I, do artigo 124 usque 127, e Capitulo V, do artigo 132 usque 143, da Lei nº 1.366 de 02 de Abril de 1992 (Estatuto do Servidor Público Municipal) e artigos 144 usque 146, do Autógrafo de Lei Nº 475, de 28 de maio de 2003, são também deveres aqueles inerentes à competência de cada integrante da Corporação, segundo os artigos 8º usque 19 da presente Lei.'}),
'M053':('LC nº 053/2021 — trechos selecionados',base+'a2a513e7-000c-4c11-816c-056fce1d0718.pdf','source-5.pdf',{
'8':'Art. 8º. Fica fixada em 100 (cem) a quantidade de cargos da Guarda Civil de Parnaíba.',
'8A':'Art. 8-A. Nos próximos concursos públicos a serem realizados, a composição de mulheres para compor a Guarda Civil Municipal de Parnaíba deve corresponder de no mínimo 20% (vinte por cento) das vagas ofertadas.',
'8BI':'I - Possuir, no mínimo, ensino médio completo (2º grau) ou equivalente;',
'8BIII':'III - Estar habilitado para dirigir veículo automotor, nas categorias “AB” ou superior;'}),
'M096':('LC nº 096/2025 — alteração de idade',base+'5e6f17e3-9201-4346-9c50-4ea03d7995aa.pdf','source-7.pdf',{
'1':'II – ter idade mínima de 18 (dezoito) anos até a data da matrícula no curso de formação;',
'2':'Art. 2º Fica revogada a parte final do inciso II do art. 8-B da Lei Complementar nº 10/2017 que estabelecia idade máxima para ingresso no cargo de Guarda Civil Municipal.'})}
municipal['M023']=('LC nº 023/2013 — trechos da publicação original','https://sts-gestao.s3.amazonaws.com/uploads/leis/6300f8b05b77bc6df2d422f28445aec8.pdf','LC023.pdf',{'1':'Art. 1º. Fica instituído o Sistema Municipal Integrado de Segurança do Município de Parnaíba, articulado com as ações das forças de segurança pública, buscando a mútua cooperação entre os órgãos da administração municipal, estadual e federal, para coibir as práticas predatórias ao patrimônio público e para execução de ações, complementares e auxiliares às polícias, tendentes a garantir a segurança do cidadão nos espaços e eventos públicos.'})
municipal['M010']=('LC nº 010/2017 — trechos selecionados',base+'cda3c223-dc32-4287-9e29-698e4b35b043.pdf','source-1.pdf',{'1':'Art. 1º. Ficam unificados os quadros de Agentes de Trânsito e Guardas Civis Municipais, os quais passarão a denominar-se Guarda Civil de Parnaíba, em harmonia com o que prescreve a Lei Federal nº 13.022, de 08 de agosto de 2014.','3':'Art. 3º. A Guarda Civil de Parnaíba, vinculada ao Chefe do Poder Executivo, é instituição de caráter civil, uniformizada e armada conforme previsto em lei, tendo a função de proteção municipal preventiva, ressalvadas as competências da União dos Estados e do Distrito Federal.'})
municipal['M020']=('LC nº 020/2018 — vinculação da guarda',base+'0caa4be9-7511-4050-bc44-913e56322f62.pdf','source-3.pdf',{'3':'Art. 3º. A Guarda Civil de Parnaíba, vinculada à Secretaria de Transporte, Trânsito e da Articulação com as Forças de Segurança, instituição de caráter civil, uniformizada e armada conforme previsto em lei, tendo a função de proteção municipal preventiva, ressalvadas as competências da União, dos Estados e do Distrito Federal.'})
for key,(title,url,file,arts) in municipal.items():
 norm(key,title,url,arts,'other','Câmara Municipal' if key=='LOMPHB' else 'Documento disponibilizado pela banca IGEDUC')
 for a in bundle[key]['articles'].values():a['title']='Trecho selecionado — '+a['title'];a['notice']='Seleção parcial do documento identificado. Não é uma consolidação integral; leia o PDF e as alterações posteriores. O bloco da Lei nº 1.366/1992 permanece adiado.'

 if key=='M1989':
  bundle[key]['articles']['28p']['notice']='Trecho da redação histórica disponibilizada pela banca. Não é o percentual do quadro remuneratório do edital de 2026, que indica 70% com referência à Lei nº 2.681/2012. Não é uma consolidação remuneratória atual.'
 if key=='M010':
  bundle[key]['articles']['3']['notice']='Redação histórica dada em 2017 ao art. 3º da LC nº 023/2013; vinculação alterada pela LC nº 020/2018. Trecho parcial, não consolidação.'
 manifest[key]={'url':url,'sha256':hashlib.sha256((CACHE/file).read_bytes()).hexdigest(),'retrieved':'2026-12-02','articles':list(arts),'partial':True}
(ROOT/'referencias-v56.js').write_text('/* V56 — fontes primárias e trechos identificados; coleta de 02/12/2026. */\nconst LAW_V56='+json.dumps(bundle,ensure_ascii=False,indent=2)+';\nfor(const [key,norm] of Object.entries(LAW_V56)){if(LAW_TEXTS[key])Object.assign(LAW_TEXTS[key].articles,norm.articles);else LAW_TEXTS[key]=norm;}\n')
(ROOT/'scripts/laws-v56-sources.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print({k:len(v['articles']) for k,v in bundle.items()})
