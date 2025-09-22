import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Pause, RotateCcw, Maximize, Volume2, VolumeX, Info, Map, Compass, Sparkles, Mic, MicOff, Languages, Globe2, Loader2 } from "lucide-react";
import { useState } from "react";

const VirtualTour = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAudio, setHasAudio] = useState(true);
  const [showInfo, setShowInfo] = useState(true);
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState('en');
  const [transcript, setTranscript] = useState<string>("");
  const [processing, setProcessing] = useState(false);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ne', label: 'नेपाली' },
    { code: 'bo', label: 'བོད་ (Tibetan)' }
  ];

  const samplePrompts: Record<string,string[]> = {
    en: ['Explain the murals','What is the significance of the prayer wheels?','Tell me about Guru Rinpoche'],
    hi: ['भित्ति चित्र समझाइए','प्रार्थना चक्करों का महत्व क्या है?','गुरु रिनपोछे के बारे में बताएं'],
    ne: ['भित्ते चित्रको अर्थ के हो?','प्रार्थना चर्खाको महत्व','गुरु रिन्पोछे को परिचय दिनुहोस्'],
    bo: ['རིས་དེབ་དངོས་གནས་གསལ་བཤད།','སྒྱུར་འཁོར་གྱི་དོན་དག','པདྨ་འབྱུང་གནས་ཀྱི་ལོ་རྒྱུས་']
  };

  const handleToggleMic = () => {
    if (processing) return;
    if (!listening) {
      setListening(true);
      // Dummy simulation of capturing speech
      setProcessing(true);
      setTimeout(()=>{
        setTranscript(prev=> prev + (prev? '\n': '') + '[User speech in '+ language +']');
        setProcessing(false);
        setListening(false);
      }, 1800);
    } else {
      setListening(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-prayer">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold sacred-text mb-4">
            360° Virtual Tours
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the sacred spaces through immersive virtual reality. Walk through ancient halls, 
            observe intricate art, and feel the spiritual atmosphere from anywhere in the world.
          </p>
          <div className="w-24 h-1 bg-gradient-sunset mx-auto mt-6" />
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="monastery-card overflow-hidden">
            <CardHeader className="bg-gradient-monastery text-prayer-cream">
              <CardTitle className="flex items-center justify-between">
                <span>Rumtek Monastery - Main Prayer Hall</span>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setHasAudio(!hasAudio)}
                    className="text-prayer-cream hover:bg-prayer-cream/20"
                  >
                    {hasAudio ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-prayer-cream hover:bg-prayer-cream/20"
                  >
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {/* 360° Viewer Placeholder / Pseudo 3D Panorama */}
              <div className="relative aspect-video bg-gradient-to-br from-monastery-saffron/20 to-mandala-orange/20 flex items-center justify-center overflow-hidden">
                {/* Simulated rotating panoramic ring */}
                <div className="absolute inset-0 flex items-center justify-center perspective-[2000px]">
                  <div className={`relative h-[320px] w-[320px] [transform-style:preserve-3d] animate-[spin_40s_linear_infinite] opacity-60`}> 
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-[120px] h-[160px] -mt-[80px] -ml-[60px] rounded-xl border border-monastery-gold/20 bg-gradient-monastery/40 backdrop-blur-sm flex items-center justify-center text-prayer-cream text-xs shadow-prayer"
                        style={{
                          transform: `rotateY(${i * 30}deg) translateZ(480px)`
                        }}
                      >
                        Wall Art {i + 1}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Central 360° indicator & interaction helper */}
                <div className="relative z-10 text-center p-4 max-w-xl">
                  <div className="w-28 h-28 bg-gradient-monastery rounded-full flex items-center justify-center mb-4 mx-auto mandala-glow relative">
                    <div className="w-20 h-20 border-2 border-monastery-gold rounded-full flex items-center justify-center animate-pulse">
                      <span className="text-prayer-cream font-bold text-sm tracking-wider">360°</span>
                    </div>
                    <div className="absolute inset-0 rounded-full border-4 border-monastery-gold/10 animate-[ping_3s_linear_infinite]" />
                  </div>
                  <p className="text-muted-foreground mb-3 font-medium">Prototype Immersive Space</p>
                  <p className="text-xs text-muted-foreground/80 leading-relaxed">
                    This rotating ring simulates where panoramic monastery imagery & sacred murals would appear.
                    Final build: drag to rotate, scroll/pinch to zoom, tap glowing hotspots to open artifact info, audio guidance, language overlays.
                  </p>
                </div>

                {/* Hotspot mockups */}
                {[{x:'15%',y:'30%',label:'Thangka Art'},{x:'70%',y:'55%',label:'Offering Table'},{x:'40%',y:'70%',label:'Prayer Wheel'}].map((h,i)=> (
                  <button
                    key={i}
                    style={{left:h.x, top:h.y}}
                    className="absolute z-20 group"
                    onClick={()=> setShowInfo(true)}
                  >
                    <span className="relative flex h-10 w-10">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-monastery-gold opacity-30" />
                      <span className="relative inline-flex rounded-full h-10 w-10 bg-gradient-monastery items-center justify-center text-prayer-cream text-[10px] font-semibold shadow-prayer">
                        i
                      </span>
                    </span>
                    <span className="absolute left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-[11px] bg-monastery-maroon text-prayer-cream py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition" >{h.label}</span>
                  </button>
                ))}

                {/* Floating legend & compass */}
                <div className="absolute top-4 left-4 space-y-2 z-30">
                  <div className="px-3 py-1 text-[11px] rounded bg-monastery-maroon/80 text-prayer-cream flex items-center gap-1 backdrop-blur-sm"><Compass className="h-3 w-3" />Orientation</div>
                  <div className="px-3 py-1 text-[11px] rounded bg-monastery-maroon/70 text-prayer-cream flex items-center gap-1 backdrop-blur-sm"><Map className="h-3 w-3" />Hotspots: 12</div>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 border-2 border-monastery-gold/40 rounded-full flex items-center justify-center bg-monastery-maroon/40 backdrop-blur-sm">
                  <div className="w-2 h-2 bg-monastery-gold rounded-full" />
                </div>
              </div>

              {/* Tour Controls & Concept Toggle */}
              <div className="bg-prayer-cream/50 backdrop-blur-sm border-t border-monastery-gold/20 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="btn-monastery"
                    >
                      {isPlaying ? (
                        <Pause className="mr-2 h-4 w-4" />
                      ) : (
                        <Play className="mr-2 h-4 w-4" />
                      )}
                      {isPlaying ? "Pause Tour" : "Start Guided Tour"}
                    </Button>
                    
                    <Button variant="outline" className="hover:bg-monastery-saffron/10">
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Reset View
                    </Button>
                    <Button variant="outline" className="hover:bg-monastery-saffron/10" onClick={()=> setShowInfo(!showInfo)}>
                      <Info className="mr-2 h-4 w-4" />
                      {showInfo ? 'Hide Concept' : 'Show Concept'}
                    </Button>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>Duration: 8 minutes</span>
                    <span>•</span>
                    <span>Narrated in English</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Progress</span>
                    <span>2:30 / 8:00</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-sunset h-2 rounded-full transition-all duration-300" 
                      style={{ width: "31%" }}
                    />
                  </div>
                </div>

                {showInfo && (
                  <div className="mt-6 grid md:grid-cols-3 gap-4 text-xs text-muted-foreground">
                    {[{
                      title:'Guided Narrative',
                      icon: Sparkles,
                      desc:'Layered storytelling: history, art symbolism, conservation notes.'
                    },{
                      title:'Cultural Hotspots',
                      icon: Map,
                      desc:'Clickable markers reveal high-res images, translations, audio chants.'
                    },{
                      title:'Multi-language Overlay',
                      icon: Info,
                      desc:'Dynamic subtitles & voice guidance (English, Hindi, Nepali, Tibetan).'
                    }].map((f,i)=>(
                      <div key={i} className="p-4 rounded-lg bg-monastery-maroon/5 border border-monastery-gold/20 flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-monastery flex items-center justify-center text-prayer-cream">
                          <f.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-monastery-maroon text-[11px] uppercase tracking-wide">{f.title}</p>
                          <p className="mt-1 leading-relaxed">{f.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Tour Options */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              { name: "Main Assembly Hall", duration: "6 min", status: "Available" },
              { name: "Golden Stupa Chamber", duration: "4 min", status: "Available" },
              { name: "Meditation Gardens", duration: "5 min", status: "Coming Soon" },
            ].map((tour, index) => (
              <Card key={index} className="monastery-card">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-monastery rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="h-6 w-6 text-prayer-cream" />
                  </div>
                  <h3 className="font-semibold sacred-text mb-2">{tour.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{tour.duration}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    disabled={tour.status === "Coming Soon"}
                    className="w-full"
                  >
                    {tour.status}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Voice Assistant Prototype */}
          <div className="mt-16">
            <Card className="monastery-card overflow-hidden">
              <CardHeader className="bg-gradient-monastery text-prayer-cream flex flex-row items-center justify-between space-y-0 py-6">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Globe2 className="h-5 w-5" /> Immersive Voice Guide (Prototype)
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <select
                      value={language}
                      onChange={(e)=> setLanguage(e.target.value)}
                      className="appearance-none text-xs bg-monastery-maroon/40 border border-monastery-gold/30 rounded-md py-1 pl-7 pr-6 focus:outline-none focus:ring-2 focus:ring-monastery-gold/50"
                    >
                      {languages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
                    </select>
                    <Languages className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-prayer-cream" />
                  </div>
                  <Button
                    variant={listening ? 'destructive' : 'outline'}
                    size="sm"
                    onClick={handleToggleMic}
                    className={"flex items-center gap-2 " + (listening ? 'bg-monastery-gold text-monastery-maroon hover:bg-monastery-gold/90' : '')}
                  >
                    {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    {processing ? 'Processing…' : listening ? 'Stop' : 'Speak'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Transcript & Response */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold tracking-wide text-monastery-maroon uppercase">Live Transcript (Mock)</h3>
                    <div className="h-40 bg-prayer-cream/60 border border-monastery-gold/20 rounded-md p-3 text-xs overflow-auto whitespace-pre-wrap font-mono">
                      {transcript || 'Say something like: "Explain the murals"'}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <Sparkles className="h-3 w-3" /> AI Cultural Knowledge Engine (planned)
                    </div>
                  </div>

                  {/* Sample prompts & Flow */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold tracking-wide text-monastery-maroon uppercase">Sample Prompts</h3>
                    <div className="flex flex-wrap gap-2">
                      {samplePrompts[language].map((p,i)=> (
                        <button
                          key={i}
                          onClick={()=> setTranscript(prev=> prev + (prev?'\n':'') + p)}
                          className="text-[11px] px-3 py-1 rounded-full bg-monastery-maroon/10 hover:bg-monastery-maroon/20 border border-monastery-gold/30 transition"
                        >{p}</button>
                      ))}
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3 text-[11px]">
                      {[{
                        step:'1. Capture',
                        desc:'Speech → text with multilingual ASR'
                      },{
                        step:'2. Understand',
                        desc:'Intent + cultural ontology'
                      },{
                        step:'3. Respond',
                        desc:'Localized narration + hotspots'
                      }].map((s,i)=>(
                        <div key={i} className="p-3 rounded-md bg-gradient-to-br from-monastery-saffron/10 to-mandala-orange/10 border border-monastery-gold/30">
                          <p className="font-semibold text-monastery-maroon mb-1">{s.step}</p>
                          <p className="leading-snug">{s.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-muted-foreground leading-relaxed">
                  Roadmap: integrate Web Speech API / Whisper for multilingual ASR, fine-tune cultural knowledge model, add offline fallback, align with heritage preservation guidelines. Current module is a static prototype for UX feedback.
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTour;