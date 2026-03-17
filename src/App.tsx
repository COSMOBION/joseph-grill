import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Star, ChevronRight, Menu, X, Flame, ArrowRight, CheckCircle2, CreditCard, Navigation } from 'lucide-react';

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-primary text-light font-sans selection:bg-accent selection:text-primary">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/95 backdrop-blur-md py-3 shadow-lg shadow-black/50' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-western text-3xl tracking-wider"><span className="text-light">JOSEPH</span> <span className="text-accent">GRILL</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
            <a href="#menu" className="hover:text-accent transition-colors">MENU</a>
            <a href="#about" className="hover:text-accent transition-colors">VERHAAL</a>
            <a href="#location" className="hover:text-accent transition-colors">LOCATIE</a>
            <button className="bg-accent text-primary px-6 py-2.5 rounded-sm font-bold hover:bg-accent-hover transition-colors shadow-[0_0_15px_rgba(242,181,68,0.3)] hover:shadow-[0_0_20px_rgba(216,156,47,0.5)]">
              RESERVEER TAFEL
            </button>
          </div>

          <button className="md:hidden text-light" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-6 right-6 text-light" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-10 h-10" />
            </button>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="font-western text-3xl hover:text-accent transition-colors">MENU</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="font-western text-3xl hover:text-accent transition-colors">VERHAAL</a>
            <a href="#location" onClick={() => setMobileMenuOpen(false)} className="font-western text-3xl hover:text-accent transition-colors">LOCATIE</a>
            <button className="bg-accent text-primary px-8 py-4 rounded-sm font-bold text-xl mt-4 hover:bg-accent-hover transition-colors">
              RESERVEER TAFEL
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/Grill-table.jpg" 
            alt="Steak on grill" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary"></div>
          
          {/* Fire/Smoke Effects */}
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-fire-glow mix-blend-screen"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-danger/20 rounded-full blur-[100px] animate-fire-glow mix-blend-screen" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-6 px-4 py-1.5 border border-accent/30 rounded-full bg-primary/50 backdrop-blur-sm">
              <span className="text-accent text-sm font-bold tracking-wider uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Vandaag open
              </span>
            </div>
            <h1 className="font-western text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight text-light drop-shadow-2xl">
              DE BESTE STEAK <br/>
              VAN <span className="text-accent">BREE</span>
            </h1>
            <p className="font-slab text-xl md:text-2xl mb-10 text-light/90 max-w-2xl mx-auto">
              Perfect gegrild vlees, warme sfeer en pure smaak.<br/>
              Alles vers bereid, recht van de grill op jouw bord.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-accent text-primary px-8 py-4 rounded-sm font-bold text-lg hover:bg-accent-hover transition-all shadow-[0_0_20px_rgba(242,181,68,0.4)] hover:shadow-[0_0_30px_rgba(216,156,47,0.6)] hover:-translate-y-1">
                Reserveer tafel
              </button>
              <a href="#menu" className="w-full sm:w-auto bg-transparent border-2 border-accent text-accent px-8 py-4 rounded-sm font-bold text-lg hover:bg-accent-hover hover:text-primary hover:border-accent-hover transition-all inline-block text-center">
                Bekijk menu
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-6 bg-secondary relative border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Beste steak die ik ooit heb gegeten." },
              { text: "Altijd perfect gebakken en super vriendelijke service." },
              { text: "Gezellige sfeer en topkwaliteit vlees." }
            ].map((review, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <div className="bg-primary/50 p-8 rounded-lg border border-white/5 relative text-center h-full flex flex-col justify-center">
                  <div className="flex items-center justify-center gap-1 mb-4">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-accent text-accent" />)}
                  </div>
                  <p className="text-light/90 italic font-slab text-lg">"{review.text}"</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us / USP */}
      <section className="py-24 px-6 bg-primary relative">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-western text-4xl md:text-5xl text-accent mb-4">WAAROM KIEZEN VOOR ONS</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Premium kwaliteit",
                desc: "Wij werken enkel met verse en zorgvuldig geselecteerde producten.",
                icon: <Star className="w-8 h-8 text-accent" />
              },
              {
                title: "Echte grill smaak",
                desc: "Alles wordt bereid op de grill voor een intense, authentieke smaak.",
                icon: <Flame className="w-8 h-8 text-accent" />
              },
              {
                title: "Met passie bereid",
                desc: "Elke schotel wordt met zorg en liefde klaargemaakt.",
                icon: <CheckCircle2 className="w-8 h-8 text-accent" />
              },
              {
                title: "Gezellig genieten",
                desc: "Een warme plek waar je rustig kan genieten van goed eten.",
                icon: <Clock className="w-8 h-8 text-accent" />
              }
            ].map((usp, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-secondary/30 p-8 rounded-lg border border-white/5 h-full hover:border-accent/30 transition-colors">
                  <div className="mb-6 bg-primary/50 w-16 h-16 rounded-full flex items-center justify-center border border-white/10">
                    {usp.icon}
                  </div>
                  <h3 className="font-slab text-2xl font-bold text-light mb-3">{usp.title}</h3>
                  <p className="text-light/70 text-sm leading-relaxed">{usp.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Full Menu Preview */}
      <section id="menu" className="py-24 px-6 bg-secondary relative border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-western text-4xl md:text-5xl text-light mb-4">HET MENU</h2>
              <p className="text-light/70 max-w-2xl mx-auto">Direct van de grill, vers bereid en snel geserveerd.</p>
            </div>
          </FadeIn>

          <MenuTabs />
        </div>
      </section>

      {/* About / Story */}
      <section id="about" className="py-0 bg-primary">
        <div className="flex flex-col lg:flex-row min-h-[80vh]">
          <div className="lg:w-1/2 relative min-h-[50vh] lg:min-h-full">
            <img 
              src="/Interior1.jpg" 
              alt="Chef grilling" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary lg:bg-gradient-to-l lg:from-transparent lg:to-primary/20"></div>
          </div>
          <div className="lg:w-1/2 flex items-center justify-center p-12 lg:p-24">
            <FadeIn>
              <h2 className="font-western text-4xl md:text-5xl text-accent mb-8">ONS VERHAAL</h2>
              <div className="space-y-6 text-light/80 font-slab text-lg leading-relaxed">
                <p>
                  Gelegen in het hart van Bree verwelkomt Joseph Grill je in een authentiek Argentijns restaurant waar passie voor grillen centraal staat.
                </p>
                <p>
                  Bij ons draait alles om pure smaak, kwaliteit en vakmanschap. We werken uitsluitend met verse ingrediënten en bereiden elk gerecht met zorg en aandacht.
                </p>
                <p>
                  Van perfect gegrilde steaks tot karaktervolle grillgerechten — alles komt rechtstreeks van het vuur, zoals het hoort.
                </p>
                <p>
                  Bij Joseph Grill proef je niet alleen eten, maar een echte Argentijnse beleving. Elke hap vertelt een verhaal van vuur, traditie en passie.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Atmosfeer Gallery */}
      <section className="py-24 bg-primary overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <FadeIn>
            <h2 className="font-western text-4xl md:text-5xl text-accent mb-4 text-center">ATMOSFEER</h2>
            <p className="text-light/80 font-slab text-lg text-center max-w-2xl mx-auto">
              Een warme en gezellige omgeving waar je je meteen thuis voelt. Perfect voor een ontspannen avond met vrienden, familie of gewoon lekker eten.
            </p>
          </FadeIn>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-8 px-6 snap-x snap-mandatory scrollbar-hide">
          {[
            "/Interior-2.jpg",
            "/Interior1.jpg",
            "/Grill-table.jpg"
          ].map((img, i) => (
            <div key={i} className="min-w-[80vw] md:min-w-[40vw] h-[400px] snap-center rounded-lg overflow-hidden relative group">
              <img src={img} alt="Interior" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Hoe het werkt */}
      <section className="py-24 px-6 bg-secondary relative">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-western text-4xl md:text-5xl text-light mb-4">HOE HET WERKT</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0"></div>
            
            {[
              {
                step: "1",
                title: "Kies je gerecht",
                desc: "Bekijk het menu en ontdek onze specialiteiten."
              },
              {
                step: "2",
                title: "Reserveer of kom langs",
                desc: "Snel en eenvoudig."
              },
              {
                step: "3",
                title: "Geniet",
                desc: "Laat je verrassen door smaak en kwaliteit."
              }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.2} className="relative z-10">
                <div className="bg-primary p-8 rounded-lg border border-white/5 text-center h-full">
                  <div className="w-16 h-16 mx-auto bg-accent text-primary rounded-full flex items-center justify-center font-western text-3xl mb-6 shadow-[0_0_15px_rgba(242,181,68,0.3)]">
                    {item.step}
                  </div>
                  <h3 className="font-slab text-2xl font-bold text-light mb-3">{item.title}</h3>
                  <p className="text-light/70 text-sm">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section id="location" className="py-24 px-6 bg-primary relative border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="font-western text-4xl text-accent mb-8">LOCATIE & CONTACT</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Adres</h3>
                    <p className="text-light/70 mb-2">Opitterstraat 19, 3960 Bree</p>
                    <a href="https://maps.google.com/?q=Opitterstraat+19,+3960+Bree" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-light transition-colors text-sm font-bold uppercase tracking-wider">
                      <Navigation className="w-4 h-4" /> Route plannen
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Contact</h3>
                    <p className="text-light/70 mb-1">Tel.: <a href="tel:089775538" className="hover:text-accent transition-colors">089 77 55 38</a></p>
                    <p className="text-light/70 mb-1">GSM: <a href="tel:+32472340550" className="hover:text-accent transition-colors">+32 472 34 05 50</a></p>
                    <p className="text-light/70">E-mail: <a href="mailto:josephgrill@hotmail.com" className="hover:text-accent transition-colors">josephgrill@hotmail.com</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div className="w-full max-w-xs">
                    <h3 className="font-bold text-lg mb-3">Openingsuren</h3>
                    <table className="w-full text-light/70 text-sm">
                      <tbody>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Maandag</td>
                          <td className="py-2 text-right">Vanaf 18:00 tot 20:00</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Dinsdag</td>
                          <td className="py-2 text-right">Vanaf 18:00 tot 20:00</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Woensdag</td>
                          <td className="py-2 text-right">Gesloten</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Donderdag</td>
                          <td className="py-2 text-right">Vanaf 18:00 tot 20:00</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Vrijdag</td>
                          <td className="py-2 text-right">Vanaf 18:00 tot sluiting</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Zaterdag</td>
                          <td className="py-2 text-right">Vanaf 18:00 tot sluiting</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-2 font-medium">Zondag</td>
                          <td className="py-2 text-right">Vanaf 17:00 tot sluiting</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CreditCard className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Betaling</h3>
                    <ul className="text-light/70 text-sm space-y-1">
                      <li>• Bancontact</li>
                      <li>• Cash</li>
                      <li>• Elektronische maaltijdcheques</li>
                    </ul>
                  </div>
                </div>
              </div>

            </FadeIn>

            <FadeIn delay={0.2} className="h-[400px] lg:h-auto bg-secondary rounded-lg overflow-hidden border border-white/5 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2503.240589988313!2d5.600103381007892!3d51.140914325367504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c0d3e8b46b9e55%3A0x308106b31f56996b!2sJoseph%20Grill!5e0!3m2!1sen!2sbe!4v1773769926169!5m2!1sen!2sbe" 
                className="w-full h-full min-h-[400px]" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-secondary relative overflow-hidden text-center border-t border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-secondary"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <FadeIn>
            <Flame className="w-12 h-12 text-accent mx-auto mb-6" />
            <h2 className="font-western text-5xl md:text-6xl text-light mb-6">KLAAR VOOR EEN ECHTE STEAK ERVARING?</h2>
            <p className="font-slab text-xl text-light/80 mb-10">Reserveer je tafel of ontdek het menu.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-accent text-primary px-10 py-5 rounded-sm font-bold text-xl hover:bg-accent-hover transition-all shadow-[0_0_20px_rgba(242,181,68,0.4)] hover:shadow-[0_0_30px_rgba(216,156,47,0.6)] hover:-translate-y-1">
                Reserveer nu
              </button>
              <a href="#menu" className="w-full sm:w-auto bg-transparent border-2 border-accent text-accent px-10 py-5 rounded-sm font-bold text-xl hover:bg-accent-hover hover:text-primary hover:border-accent-hover transition-all inline-block text-center">
                Bekijk menu
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A0F0A] py-8 px-6 text-center border-t border-white/5">
        <p className="text-light/40 text-sm">&copy; {new Date().getFullYear()} Joseph Grill. Alle rechten voorbehouden.</p>
      </footer>
    </div>
  );
}

// Menu Tabs Component
function MenuTabs() {
  const [activeTab, setActiveTab] = useState('Specials van de houtskool grill');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const categories = [
    'Koude voorgerechten',
    'Warme voorgerechten',
    'Spareribs',
    'Specials van de houtskool grill',
    'Gerechten per gewicht',
    'Extra (Warme sauzen)',
    'Kip gerechten',
    'Saté gerechten',
    'Seafood',
    'Vegetarisch menu',
    'Kindermenu',
    'Bijgerechten (Supplement)',
    'Desserts'
  ];
  
  const menuData: Record<string, { name: string, desc: string, price: string, badge?: string }[]> = {
    'Koude voorgerechten': [
      { name: 'Carpaccio de ternera', desc: 'Het beroemde Italiaanse voorgerecht van dun gesneden rauwe Argentijnse ossenhaas met olijfolie, pijnboompitten en Parmezaanse kaas', price: '€17.50' },
    ],
    'Warme voorgerechten': [
      { name: 'Frutti di mare', desc: 'Zeevruchten gebakken met knoflook geserveerd met een romige basilicumsaus', price: '€10.50' },
      { name: 'Pinchos de gambas', desc: 'Gegrilde gamba\'s met verse knoflook en speciale kruiden, geserveerd met een romige kreeftensaus en brood', price: '€11.50' },
      { name: 'Alas de pollo "Smokey Joe"', desc: 'Kippenvleugeltjes naar Amerikaanse stijl', price: '€8.50' },
      { name: 'Champignons El Joseph', desc: 'Champignons, heerlijke kruiden en een roomsaus, geserveerd met brood en kruidenboter', price: '€7.50' },
      { name: 'Ensalada de pollo picante', desc: 'Frisse salade met gegrilde reepjes pikante kipfilet (warm en koud) en een heerlijke cocktailsaus', price: '€10.50' },
      { name: 'Steak al pan', desc: 'Stukjes Argentijnse steak gebakken met ui en champignons, geserveerd met brood en kruidenboter (Super Lekker!!)', price: '€10.50' },
      { name: 'Kippenlevers', desc: 'Kippenlevers met knoflook, ui en champignons', price: '€8.50' },
    ],
    'Spareribs': [
      { name: 'El Joseph tasty ribs (zoet of hot)', desc: 'Bereid volgens de chef\'s eigen zéér geheime recept', price: '€25.50' },
      { name: 'El Joseph tasty ribs (zoet of hot) XXL', desc: 'Bereid volgens de chef\'s eigen zéér geheime recept', price: '€32.50' },
      { name: 'Taste ribs à Volonté (zoet of hot)', desc: 'Uitsluitend te bestellen per tafel', price: '€37.50' },
    ],
    'Specials van de houtskool grill': [
      { name: 'Plato de carne picada', desc: 'Gemengd gehakt uit verschillende Argentijnse steaks met gebakken champignons', price: '€21.50' },
      { name: 'Bife al Gusto 250 gr', desc: 'Argentijnse steak met saus naar keuze: pepersaus of champignonsaus', price: '€34.50' },
      { name: 'Combinacion hacienda', desc: '150 gr entrecote en 150 gr Argentijnse steak met gegrilde tomaten', price: '€35.00' },
      { name: 'Joseph specialplato de carne', desc: 'De drie beste steaks op één bord - 350 gr eetplezier', price: '€34.50' },
      { name: 'Bife de lomo al bearnesa', desc: 'Argentijnse ossenhaas met bearnaisesaus - 250 gr eetplezier', price: '€40.50' },
      { name: 'Lomo y langostina', desc: '200 gr Argentijnse ossenhaas met twee gegrilde gamba\'s', price: '€43.00' },
      { name: 'Combinacion El Joseph', desc: '150 gr entrecote, 150 gr ossenhaas, spareribs met gegrilde tomaten en peper', price: '€43.50' },
      { name: 'Costillas de Cordero', desc: 'Lamskoteletten van de grill', price: '€27.50' },
      { name: 'Brochette de Ternera (runds)', desc: 'Argentijns rundsvlees met gebakken ui, champignons en paprika', price: '€37.50' },
      { name: 'Brochette de Ternera (varkenshaas)', desc: 'Varkensvleesspies met uien, gebakken champignons en paprika', price: '€29.50' },
      { name: 'Gran El Joseph mixto 2 personen', desc: 'Joseph Grill presenteert het meest complete vleesassortiment, geserveerd op uw eigen tafelgrill (uitsluitend te bestellen per 2 personen)', price: '€67.50' },
      { name: 'Joseph mixgrill', desc: 'Ossenhaas, varkenshaas, ribeye en kip', price: '€31.50' },
      { name: 'Argentijnse mixgrill - kip', desc: 'Ossenhaas, varkenshaas, kip en spareribs', price: '€32.50' },
      { name: 'Argentijnse mixgrill - lamskotelet', desc: 'Ossenhaas, varkenshaas, lamskotelet en spareribs', price: '€33.75' },
      { name: 'Joseph special', desc: 'Ossenhaas, varkenshaas, lamskotelet, ribeye en kip', price: '€32.50' },
    ],
    'Gerechten per gewicht': [
      { name: 'T-Bone steak 550g', desc: 'Met champignons, ui en paprika', price: '€43.50' },
      { name: 'Ribeye 250g', desc: '', price: '€37.50' },
      { name: 'Ribeye 300g', desc: '', price: '€39.50' },
      { name: 'Ribeye 350g', desc: '', price: '€40.50' },
      { name: 'Entrecote 250g', desc: '', price: '€37.50' },
      { name: 'Entrecote 300g', desc: '', price: '€39.50' },
      { name: 'Entrecote 350g', desc: '', price: '€40.50' },
      { name: 'Ossenhaas 250g', desc: '', price: '€39.50' },
      { name: 'Ossenhaas 300g', desc: '', price: '€42.50' },
      { name: 'Ossenhaas 350g', desc: '', price: '€44.50' },
      { name: 'Varkenshaasje 250g', desc: '', price: '€24.00' },
      { name: 'Varkenshaasje 300g', desc: '', price: '€26.00' },
      { name: 'Varkenshaasje 350g', desc: '', price: '€27.50' },
      { name: 'Tournedos 250g', desc: '', price: '€41.50' },
      { name: 'Tournedos 300g', desc: '', price: '€44.00' },
      { name: 'Tournedos 350g', desc: '', price: '€46.00' },
      { name: 'Argentijnse steak 250g', desc: '', price: '€32.50' },
      { name: 'Argentijnse steak 300g', desc: '', price: '€35.00' },
      { name: 'Argentijnse steak 350g', desc: '', price: '€37.50' },
    ],
    'Extra (Warme sauzen)': [
      { name: 'Bearnaisesaus', desc: 'Warme saus', price: '€3.50' },
      { name: 'Champignonsaus', desc: 'Warme saus', price: '€3.00' },
      { name: 'Pepersaus', desc: 'Warme saus', price: '€3.00' },
      { name: 'Stroganoffsaus', desc: 'Warme saus', price: '€3.50' },
    ],
    'Kip gerechten': [
      { name: 'Penchugo de pollo', desc: 'Gemarineerde botermalse kipfilet met champignons, ui en paprika', price: '€25.00' },
      { name: 'Kipfillet met roomsaus', desc: 'Met champignons, ui en paprika', price: '€27.50' },
      { name: 'Hete kip', desc: 'Met champignons, ui en paprika', price: '€28.50' },
      { name: 'Gegrilde kip', desc: 'Met champignons, ui en paprika', price: '€27.50' },
    ],
    'Saté gerechten': [
      { name: 'Kipsaté', desc: 'Met kroepoek, gebakken banaan, gebakken ananas, uien en heerlijke satésaus', price: '€27.50' },
      { name: 'Saté (varkenshaasje)', desc: 'Met kroepoek, gebakken banaan, gebakken ananas, uien en heerlijke satésaus', price: '€29.50' },
      { name: 'Saté duckdalf (Argentijnse steak)', desc: 'Met kroepoek, gebakken banaan, gebakken ananas, uien en heerlijke satésaus', price: '€33.50' },
    ],
    'Seafood': [
      { name: 'Rodaja de salmon', desc: 'Moot zalmfilet van de grill met een romige kreeftensaus', price: '€27.50' },
      { name: 'Gambas a la Parilla', desc: 'Gegrilde of gebakken gamba\'s (naar keuze) met olijfolie, verse knoflook en een romige kreeftensaus', price: '€27.50' },
      { name: 'Tilapia', desc: 'Moot zalmfilet van de grill met een romige kreeftensaus', price: '€21.00' },
      { name: 'Calamari', desc: 'Gegrilde of gebakken calamari met een romige kreeftensaus', price: '€21.50' },
      { name: 'Mix vis', desc: 'Fantasie van de chef', price: '€35.00' },
    ],
    'Vegetarisch menu': [
      { name: 'Menu Vegetariano con Arroz', desc: 'Vegetarisch menu met rijst', price: '€22.50' },
    ],
    'Kindermenu': [
      { name: 'Kip', desc: 'Kindermenu (tot 12 jaar)', price: '€11.50' },
      { name: 'Spareribs', desc: 'Kindermenu (tot 12 jaar)', price: '€14.00' },
      { name: 'Mix grill', desc: 'Kindermenu (tot 12 jaar)', price: '€17.00' },
    ],
    'Bijgerechten (Supplement)': [
      { name: 'Papas Fritas', desc: 'Steakhouse frieten', price: '€3.00' },
      { name: 'Baked Potato', desc: 'Gepofte aardappel met kruidenboter', price: '€3.50' },
      { name: 'Choco a la Brasa', desc: 'Maiskolf met roomboter of kruidenboter', price: '€2.50' },
      { name: 'Arroz Criollo', desc: 'Warme gekruide rijst', price: '€6.50' },
      { name: 'Potato El Joseph', desc: 'Gebakken aardappel met spek en uien', price: '€6.50' },
    ],
    'Desserts': [
      { name: 'Tiramisu', desc: 'Dessert op basis van mascarpone, room en Amaretto. Uit eigen keuken!', price: '€6.50' },
      { name: 'Creme Brulée', desc: '', price: '€6.50' },
      { name: 'Nougato Glacéo', desc: '', price: '€6.50' },
      { name: 'Vacherins Glacéo', desc: '', price: '€6.50' },
      { name: 'Corbeilles de fruits', desc: '', price: '€6.50' },
      { name: 'Moelleux', desc: '', price: '€7.50' },
    ]
  };

  return (
    <div className="flex flex-col gap-8 lg:gap-12">
      {/* Category Selection Header */}
      <div className="flex flex-col items-center justify-center gap-4 mb-4">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary/50 border border-accent/30 text-accent px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-accent hover:text-primary transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(242,181,68,0.1)] hover:shadow-[0_0_20px_rgba(242,181,68,0.3)]"
        >
          <Menu className="w-4 h-4" /> Alle categorieën
        </button>
        <h2 className="font-western text-3xl md:text-4xl text-light text-center">
          {activeTab}
        </h2>
      </div>

      {/* Category Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-[10%] md:p-[15%] bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-secondary border border-accent/20 rounded-2xl w-full h-full max-h-full overflow-hidden flex flex-col relative shadow-2xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0 bg-secondary z-10">
                <h3 className="font-western text-2xl text-accent">Kies een categorie</h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-light/70 hover:text-accent transition-colors p-2 rounded-full hover:bg-white/5"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveTab(cat);
                      setIsModalOpen(false);
                    }}
                    className={`p-4 rounded-xl text-left font-bold uppercase tracking-wider transition-all ${
                      activeTab === cat 
                        ? 'bg-accent text-primary shadow-[0_0_15px_rgba(242,181,68,0.3)]' 
                        : 'bg-primary/30 text-light/80 hover:bg-primary/60 hover:text-accent'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu Items */}
      <div className="flex-1 max-w-4xl mx-auto w-full">
        {activeTab === 'Gerechten per gewicht' ? (
          <motion.div
            key="gewicht"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-12 w-full"
          >
            {/* Featured T-Bone */}
            <div className="relative p-8 md:p-10 rounded-xl border border-accent/40 bg-primary/40 shadow-[0_0_30px_rgba(242,181,68,0.15)] hover:shadow-[0_0_40px_rgba(216,156,47,0.25)] transition-all text-center group mt-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary px-6 py-1.5 border border-accent/40 rounded-full">
                <span className="text-accent text-xs font-bold uppercase tracking-widest">Specialiteit</span>
              </div>
              <h3 className="font-western text-4xl md:text-5xl text-light mb-3 group-hover:text-accent transition-colors">T-Bone steak <span className="text-2xl md:text-3xl text-light/70">(550g)</span></h3>
              <p className="text-light/70 font-slab mb-8 text-lg">Met champignons, ui en paprika</p>
              <span className="font-western text-accent text-5xl drop-shadow-[0_0_15px_rgba(242,181,68,0.4)]">€43.50</span>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto rounded-xl border border-white/5 bg-primary/20">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02]">
                    <th className="py-5 px-6 font-slab text-light/90 font-bold uppercase tracking-wider text-sm">Vlees</th>
                    <th className="py-5 px-6 font-slab text-light/90 font-bold uppercase tracking-wider text-sm text-center">250g</th>
                    <th className="py-5 px-6 font-slab text-accent font-bold uppercase tracking-wider text-sm text-center bg-accent/5">300g <span className="block text-[10px] text-accent/70 normal-case mt-1">Meest gekozen</span></th>
                    <th className="py-5 px-6 font-slab text-light/90 font-bold uppercase tracking-wider text-sm text-center">350g</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Ribeye', prices: ['€37.50', '€39.50', '€40.50'] },
                    { name: 'Entrecote', prices: ['€37.50', '€39.50', '€40.50'] },
                    { name: 'Ossenhaas', prices: ['€39.50', '€42.50', '€44.50'] },
                    { name: 'Varkenshaasje', prices: ['€24.00', '€26.00', '€27.50'] },
                    { name: 'Tournedos', prices: ['€41.50', '€44.00', '€46.00'] },
                    { name: 'Argentijnse steak', prices: ['€32.50', '€35.00', '€37.50'] },
                  ].map((meat, idx) => (
                    <tr key={meat.name} className="border-b border-white/5 hover:bg-white/[0.04] transition-colors group">
                      <td className="py-6 px-6 font-slab text-lg font-bold text-light group-hover:text-accent transition-colors">{meat.name}</td>
                      <td className="py-6 px-6 font-western text-accent text-xl text-center">{meat.prices[0]}</td>
                      <td className="py-6 px-6 font-western text-accent text-xl text-center bg-accent/5">{meat.prices[1]}</td>
                      <td className="py-6 px-6 font-western text-accent text-xl text-center">{meat.prices[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col w-full">
            <AnimatePresence mode="wait">
              {menuData[activeTab].map((item, i) => (
                <motion.div
                  key={`${activeTab}-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.3, delay: i * 0.05 } }}
                  exit={{ opacity: 0, transition: { duration: 0.15, delay: 0 } }}
                  className="group py-5 border-b border-white/5 hover:bg-white/[0.02] transition-all px-2 md:px-4 rounded-lg"
                >
                  <div className="flex items-start sm:items-end justify-between gap-2 sm:gap-4 mb-1">
                    <div className="flex items-center flex-wrap gap-2 sm:gap-3 min-w-0">
                      <h3 className="font-slab text-xl md:text-2xl font-bold text-light group-hover:text-accent transition-colors">{item.name}</h3>
                      {item.badge && (
                        <span className="bg-danger/20 text-danger border border-danger/30 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm mb-1 shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex-grow border-b-2 border-dotted border-white/10 mb-2 opacity-50 group-hover:opacity-100 group-hover:border-accent/30 transition-all hidden sm:block"></div>
                    
                    <span className="font-western text-accent text-2xl md:text-3xl shrink-0 mt-1 sm:mt-0">{item.price}</span>
                  </div>
                  {item.desc && (
                    <p className="text-light/60 text-sm md:text-base leading-relaxed max-w-2xl pr-0 sm:pr-16">{item.desc}</p>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
