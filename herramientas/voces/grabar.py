# Graba las voces: lee la lista de reunir.js y deja un MP3 por audio en .voci/mp3 (se puede parar y seguir).
# Uso: python herramientas/voces/grabar.py lista.json paola|kokoro parte partes
# Modelos en .voci/modelos: Piper it_IT-paola-medium (datos CC0) y Kokoro-82M (Apache 2.0). No van en el repositorio.
import sys,json,re,os,hashlib,subprocess,numpy as np
LISTA,MOTOR,PARTE,PARTES=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);OUT='.voci/mp3';os.makedirs(OUT,exist_ok=True)
# Palabras que el sintetizador acentúa mal
SOST="""pletora plètora|prodiga pròdiga|obliteri oblìteri|rosola ròsola|lanciami lànciami|bacaro bàcaro|raggomitola raggomìtola|fustiga fùstiga|additano addìtano|battibeccano battibéccano|collaudano collàudano|commemorano commèmorano|computano còmputano|confabulano confàbulano|corroborano corròborano|diafano diàfano|diafana diàfana|esacerbano esacèrbano|evadano evàdano|incensano incènsano|intasano intàsano|razzolano ràzzolano|sfavillano sfavìllano|squillano squìllano|temano tèmano|accavallano accavàllano|affamano affàmano|brucano brùcano|insegnino inségnino|ostinino ostìnino|disamine disàmine|abbino àbbino|epigoni epìgoni|crepita crèpita|ingurgita ingùrgita|medita mèdita|persuadere persuadére|tiritere tiritère|valuta valùta|valute valùte|amaca amàca|amache amàche|stentoreo stentòreo|stentorea stentòrea|eterea etèrea|etereo etèreo|cinereo cinèreo|erculeo ercùleo|erculea ercùlea|enuclea enùclea|permea pèrmea|verosimile verosìmile|inverosimile inverosìmile|gomena gòmena|gomene gòmene|nocciolo nòcciolo|adula adùla|defila defìla|in seguito in sèguito|si perdono si pèrdono|mi capita mi càpita|ti capita ti càpita|capita che càpita che|signori condomini signori condòmini|alcuni condomini alcuni condòmini|S. M. Novella Santa Maria Novella|d.C. dopo Cristo|a.C. avanti Cristo|l'88 l'ottantotto"""
PARES=[]
for x in SOST.split('|'):
    w=x.split(' ');n=len(w)//2;a,b=(' '.join(w[:n]),' '.join(w[n:])) if len(w)%2==0 else (w[0],' '.join(w[1:]))
    PARES.append((re.compile(r'(?<![\wàèéìòù])'+re.escape(a)+r'(?![\wàèéìòù])',re.I),b))
def texto(t):
    t=re.sub(r'\s*\([^)]*\)','',t) or t   # las aclaraciones entre paréntesis no se leen
    for r,b in PARES: t=r.sub(lambda m:b[0].upper()+b[1:] if m[0][0].isupper() else b,t)
    return re.sub(r'\s+',' ',t).strip()
clave=lambda l:hashlib.sha1((l['v']+'|'+l['k']).encode()).hexdigest()[:16]
def main():
    import onnxruntime as ort
    L=[l for l in json.load(open(LISTA,encoding='utf-8')) if (l['v']=='p')==(MOTOR=='paola')]
    L=[l for i,l in enumerate(L) if i%PARTES==PARTE and not os.path.exists(f"{OUT}/{clave(l)}.mp3")]
    so=ort.SessionOptions();so.intra_op_num_threads=4 if PARTES>1 else 5
    if MOTOR=='paola':
        from piper_tts import PiperVoice,SynthesisConfig
        p=PiperVoice.load('.voci/modelos/paola.onnx');p.session=ort.InferenceSession('.voci/modelos/paola.onnx',so,providers=['CPUExecutionProvider']);SR=22050
        def say(v,t):
            c=[x.audio_float_array for x in p.synthesize(t,SynthesisConfig(length_scale=1.16 if len(t)<22 else 1.08))];z=np.zeros(int(SR*.28),'float32');return np.concatenate([y for i,x in enumerate(c) for y in ((z,x) if i else (x,))])
    else:
        import kokoro_onnx
        k=kokoro_onnx.Kokoro.from_session(ort.InferenceSession('.voci/modelos/kokoro.onnx',so,providers=['CPUExecutionProvider']),'.voci/modelos/voices.bin');n=k.get_voice_style('im_nicola');V={'s':k.get_voice_style('if_sara'),'n':n,'m':n*.55+k.get_voice_style('em_alex')*.45};SR=24000
        say=lambda v,t:k.create(t,voice=V[v],speed=.95,lang='it')[0]
    for i,l in enumerate(L):
        try:
            w=np.asarray(say(l['v'],texto(l['k'])),'float32');r=np.sqrt((w[np.abs(w)>.01]**2).mean());w=w*min(.11/r,.95/np.abs(w).max())
            on=np.flatnonzero(np.abs(w)>.006);w=w[max(0,on[0]-int(SR*.04)):on[-1]+int(SR*.12)];f=f"{OUT}/{clave(l)}.mp3"
            subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','32k','-write_xing','0','-id3v2_version','0','-map_metadata','-1','-f','mp3',f+'.tmp'],input=w.tobytes(),check=True);os.replace(f+'.tmp',f)
        except Exception as e: print('FALLO',l['k'][:80],repr(e)[:200],flush=True)
        if i%200==0: print(i,len(L),flush=True)
    print('listo',len(L),flush=True)
if __name__=='__main__': main()
