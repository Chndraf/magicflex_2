"use client";

import { quizOption, quizStatus, useLanding } from "./landing-state";

export function LandingHeader() {
  const { copy, language, setLanguage, section, setSection, indicator, openLesson } = useLanding();
  return (
    <>
      <header className={"docked z-50 sticky top-0"}>
        <div className={"flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-margin-desktop lg:py-4 w-full mx-auto absolute bg-surface-container top-0 border-b border-secondary-fixed-variant/30 shadow-[0px_4px_20px_rgba(125,78,250,0.1)] shadow-md"}>
          <div className={"flex shrink-0 items-center gap-1"}>
            <img src={"/images/logo.svg"} alt={"MagicFlex Logo"} width={"40"} height={"40"} className={"opacity-90 sm:w-[60px] sm:h-[60px]"} />
            <span className={"font-headline-lg text-lg sm:text-headline-lg text-secondary-fixed-dim tracking-tight"}>{"MagicFlex"}</span>
          </div>
          <nav className={"hidden lg:flex items-center gap-gutter relative"} id={"main-nav"}>
            <a href={"#home"} className={"nav-link font-body-md text-body-md hover:text-secondary pb-1 px-2 hover:bg-surface-bright/20 transition-all duration-300 active:scale-95 transition-transform relative z-10 " + (section === "home" ? "text-secondary-fixed" : "text-on-surface-variant")} onClick={() => setSection("home")} aria-current={section === "home" ? "location" : undefined}>{copy("Beranda")}</a>
            <a href={"#tutorial"} className={"nav-link font-body-md text-body-md hover:text-secondary pb-1 px-2 hover:bg-surface-bright/20 transition-all duration-300 active:scale-95 transition-transform relative z-10 " + (section === "tutorial" ? "text-secondary-fixed" : "text-on-surface-variant")} onClick={() => setSection("tutorial")} aria-current={section === "tutorial" ? "location" : undefined}>{copy("Tutorial")}</a>
            <a href={"#materi"} className={"nav-link font-body-md text-body-md hover:text-secondary pb-1 px-2 hover:bg-surface-bright/20 transition-all duration-300 active:scale-95 transition-transform relative z-10 " + (section === "materi" ? "text-secondary-fixed" : "text-on-surface-variant")} onClick={() => setSection("materi")} aria-current={section === "materi" ? "location" : undefined}>{copy("Materi")}</a>
            <a href={"#tentangkami"} className={"nav-link font-body-md text-body-md hover:text-secondary pb-1 px-2 hover:bg-surface-bright/20 transition-all duration-300 active:scale-95 transition-transform relative z-10 " + (section === "tentangkami" ? "text-secondary-fixed" : "text-on-surface-variant")} onClick={() => setSection("tentangkami")} aria-current={section === "tentangkami" ? "location" : undefined}>{copy("Tentang Kami")}</a>
            <div id={"nav-indicator"} className={"absolute bottom-0 h-0.5 bg-secondary-fixed transition-all duration-300 ease-out z-0 pointer-events-none"} style={indicator} />
          </nav>
          <div className={"flex shrink-0 items-center gap-1.5 sm:gap-3 text-secondary dark:text-secondary"}>
            <div className={"flex items-center rounded-full border border-secondary-fixed-variant/30 bg-surface-bright/20 p-1"} role={"group"} aria-label={copy("languageSelectorLabel")}>
              <button type={"button"} data-language={"id"} title={"Gunakan Bahasa Indonesia"} className={"dashboard-language-button rounded-full px-2.5 py-1 text-xs sm:px-3 sm:text-sm font-semibold transition-colors " + (language === "id" ? "bg-primary-container text-on-primary-container" : "text-secondary-fixed")} aria-pressed={language === "id"} onClick={() => setLanguage("id")}>{"ID"}</button>
              <button type={"button"} data-language={"en"} title={"Use English"} className={"dashboard-language-button rounded-full px-2.5 py-1 text-xs sm:px-3 sm:text-sm font-semibold transition-colors " + (language === "en" ? "bg-primary-container text-on-primary-container" : "text-secondary-fixed")} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>{"EN"}</button>
            </div>
            <span className={"material-symbols-outlined cursor-pointer hover:bg-surface-bright/20 transition-all duration-300 active:scale-95 transition-transform p-1.5 sm:p-2 rounded-full"} onClick={(event) => openLesson("handout", event.currentTarget.querySelector('button') ?? event.currentTarget)}>{"auto_stories"}</span>
          </div>
        </div>
      </header>
    </>
  );
}

export function LandingMain() {
  const { copy, language, section, openLesson } = useLanding();
  return (
    <>
      <main>
        <section id={"home"} className={"relative w-full h-[800px] flex items-center justify-center overflow-hidden border-b border-outline-variant/30"}>
          <div className={"absolute inset-0 z-0"}>
            <img className={"w-full h-full object-cover"} src={"/images/bg.png"} alt={copy("heroBackgroundAlt")} />
          </div>
          <div className={"absolute inset-0 pointer-events-none overflow-hidden z-10"}>
            <div className={"element-ornament absolute w-20 h-20 animate-float-slow"} style={{"top": "20%", "left": "8%", "backgroundImage": "url(\"images/element 1.svg\")", "backgroundSize": "contain", "backgroundRepeat": "no-repeat"}} />
            <div className={"element-ornament absolute w-28 h-28 animate-float"} style={{"top": "12%", "right": "10%", "backgroundImage": "url(\"images/element 2.svg\")", "backgroundSize": "contain", "backgroundRepeat": "no-repeat"}} />
            <div className={"element-ornament absolute w-24 h-24 animate-float-fast"} style={{"top": "55%", "left": "12%", "backgroundImage": "url(\"images/element 3.svg\")", "backgroundSize": "contain", "backgroundRepeat": "no-repeat"}} />
            <div className={"element-ornament absolute w-20 h-20 animate-float-slow"} style={{"top": "65%", "right": "15%", "backgroundImage": "url(\"images/element 4.svg\")", "backgroundSize": "contain", "backgroundRepeat": "no-repeat"}} />
            <div className={"element-ornament absolute w-24 h-24 animate-float"} style={{"top": "35%", "right": "28%", "backgroundImage": "url(\"images/element 5.svg\")", "backgroundSize": "contain", "backgroundRepeat": "no-repeat"}} />
          </div>
          <div className={"relative z-20 text-center px-margin-desktop flex flex-col items-center gap-6 max-w-3xl scroll-hidden-scale"}>
            <h1 className={"font-headline-xl text-headline-xl text-secondary-fixed-dim tracking-tight mb-4 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"}>{"MagicFlex "}</h1>
            <p className={"font-body-lg text-body-lg text-on-surface max-w-2xl bg-surface-container-high/80 p-6 rounded-lg border border-outline-variant/50 backdrop-blur-md shadow-2xl leading-relaxed"}>
              {copy("Ikuti petualangan sihir yang menakjubkan untuk menguasai Flexbox, dari tingkat dasar hingga mahir.")}{" "}
            </p>
            <a className={"mt-8 bg-primary-container text-on-primary-container font-body-lg text-body-lg px-8 py-4 rounded-lg shadow-lg hover:bg-primary hover:text-on-primary hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 border border-primary/30 mystical-glow"} href={"/game#" + language}>
              <span className={"material-symbols-outlined"}>{"auto_stories"}</span>
              {copy("Mulai Petualangan")}{" "}
            </a>
          </div>
        </section>
        <section id={"tutorial"} className={"py-24 px-margin-desktop max-w-[1280px] mx-auto flex flex-col items-center bg-surface-container-lowest"}>
          <div className={"text-center mb-12 scroll-hidden"}>
            <h2 className={"font-headline-lg text-headline-lg text-secondary mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"}>{copy("Tutorial Penggunaan MagicFlex")}{" "}</h2>
            <p className={"font-body-lg text-body-lg text-on-surface-variant"}>{copy("Pelajari dasar-dasar Flexbox dengan video panduan interaktif kami.")}{" "}</p>
          </div>
          <div className={"w-full max-w-4xl bg-surface-container-highest rounded-xl p-3 shadow-2xl border border-outline-variant/30 scroll-hidden scroll-stagger-1"}>
            <div className={"w-full aspect-video bg-surface relative rounded-lg border border-outline-variant/50 flex items-center justify-center overflow-hidden"}>
              <iframe width={"1080"} height={"489"} src={"https://www.youtube.com/embed/rgSOW6lgTJE"} title={"Kuasai CSS Flexbox dengan Cara yang Ajaib dan Interaktif di MagicFlex! 🪄✨"} allow={"\n                accelerometer;\n                autoplay;\n                clipboard-write;\n                encrypted-media;\n                gyroscope;\n                picture-in-picture;\n                web-share;\n              "} referrerPolicy={"strict-origin-when-cross-origin"} allowFullScreen />
            </div>
          </div>
        </section>
        <section className={"py-24 px-margin-desktop max-w-[1280px] mx-auto bg-surface-container"} id={"materi"}>
          <div className={"text-center mb-16 scroll-hidden"}>
            <h2 className={"font-headline-lg text-headline-lg text-primary mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"}>{copy("Materi Pembelajaran")}{" "}</h2>
            <p className={"font-body-lg text-body-lg text-on-surface-variant"}>{copy("Kuasai konsep-konsep Flexbox melalui penjelasan praktis dan interaktif")}{" "}</p>
          </div>
          <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"}>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-1"} style={{"borderLeftColor": "var(--tw-colors-secondary-container)"}} onClick={(event) => openLesson("justify-content", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-primary-container/50 rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors border border-primary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"format_align_justify"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"justify-content "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Mengatur perataan item secara horizontal di sepanjang main axis container. "}</p>
              <button className={"w-full bg-transparent text-primary border border-primary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("justify-content", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-2"} style={{"borderLeftColor": "var(--tw-colors-secondary-container)"}} onClick={(event) => openLesson("align-items", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-secondary-container/50 rounded-full flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors border border-secondary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"align_items_stretch"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"align-items "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Menentukan perataan item secara vertikal pada cross axis container. "}</p>
              <button className={"w-full bg-transparent text-secondary border border-secondary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-secondary hover:text-on-secondary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("align-items", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-3"} style={{"borderLeftColor": "var(--tw-colors-tertiary-container)"}} onClick={(event) => openLesson("flex-direction", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-tertiary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-tertiary-container/50 rounded-full flex items-center justify-center mb-6 text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors border border-tertiary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"swap_calls"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"flex-direction "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Menetapkan arah barisan item (row, column, dan reverse-nya). "}</p>
              <button className={"w-full bg-transparent text-tertiary border border-tertiary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-tertiary hover:text-on-tertiary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("flex-direction", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-4"} style={{"borderLeftColor": "var(--tw-colors-secondary-container)"}} onClick={(event) => openLesson("order", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-primary-container/50 rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors border border-primary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"format_list_numbered"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"order "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Mengatur urutan tampilan item secara fleksibel tanpa mengubah HTML. "}</p>
              <button className={"w-full bg-transparent text-primary border border-primary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("order", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
          </div>
          <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8"}>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-1"} style={{"borderLeftColor": "var(--tw-colors-secondary-container)"}} onClick={(event) => openLesson("align-self", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-secondary-container/50 rounded-full flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors border border-secondary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"person_pin"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"align-self "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Mengatur perataan vertikal satu item secara spesifik, menimpa container. "}</p>
              <button className={"w-full bg-transparent text-secondary border border-secondary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-secondary hover:text-on-secondary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("align-self", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-2"} style={{"borderLeftColor": "var(--tw-colors-tertiary-container)"}} onClick={(event) => openLesson("flex-wrap", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-tertiary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-tertiary-container/50 rounded-full flex items-center justify-center mb-6 text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors border border-tertiary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"wrap_text"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"flex-wrap "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Menentukan apakah item akan pindah baris baru jika ruang tidak cukup. "}</p>
              <button className={"w-full bg-transparent text-tertiary border border-tertiary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-tertiary hover:text-on-tertiary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("flex-wrap", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-3"} style={{"borderLeftColor": "var(--tw-colors-secondary-container)"}} onClick={(event) => openLesson("flex-flow", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-primary-container/50 rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors border border-primary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"sync_alt"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"flex-flow "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Shorthand praktis untuk menggabungkan flex-direction dan flex-wrap. "}</p>
              <button className={"w-full bg-transparent text-primary border border-primary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("flex-flow", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
            <div className={"bg-surface-container-high rounded-r-lg p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group border border-outline-variant/30 book-binding relative overflow-hidden cursor-pointer grid grid-cols-1 scroll-hidden scroll-stagger-4"} style={{"borderLeftColor": "var(--tw-colors-secondary-container)"}} onClick={(event) => openLesson("align-content", event.currentTarget.querySelector('button') ?? event.currentTarget)}>
              <div className={"absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"} />
              <div className={"w-14 h-14 bg-secondary-container/50 rounded-full flex items-center justify-center mb-6 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors border border-secondary/20 backdrop-blur-sm relative z-10"}>
                <span className={"material-symbols-outlined text-2xl"}>{"align_justify_space_between"}</span>
              </div>
              <h3 className={"font-headline-lg text-[22px] text-inverse-surface mb-3 relative z-10"}>{"align-content "}</h3>
              <p className={"font-body-md text-body-md text-on-surface-variant mb-8 relative z-10 leading-relaxed"}>{"Mengatur posisi beberapa baris item pada cross axis saat multi-baris. "}</p>
              <button className={"w-full bg-transparent text-secondary border border-secondary/50 rounded py-3 font-label-sm text-label-sm uppercase hover:bg-secondary hover:text-on-secondary transition-colors relative z-10"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("align-content", event.currentTarget); }}>{copy("Mulai Belajar")}{" "}</button>
            </div>
          </div>
          <div className={"mt-16 flex justify-center scroll-hidden scroll-stagger-1"}>
            <button className={"bg-surface-bright text-on-surface font-body-lg text-body-lg px-8 py-4 rounded-full border border-outline-variant/50 shadow-md hover:bg-surface-container-highest hover:text-primary transition-all duration-300 flex items-center gap-3"} type={"button"} onClick={(event) => { event.stopPropagation(); openLesson("handout", event.currentTarget); }}>
              <span className={"material-symbols-outlined"}>{"library_books"}</span>
              {copy("Lihat Semua Bahan Ajar")}{" "}
            </button>
          </div>
        </section>
        <section className={"py-24 px-margin-desktop max-w-[1280px] mx-auto bg-surface-container-low"} id={"tentangkami"}>
          <div className={"text-center mb-20 scroll-hidden"}>
            <h2 className={"font-headline-lg text-headline-lg text-secondary mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"}>{copy("Tentang Kami")}{" "}</h2>
            <p className={"font-body-lg text-body-lg text-on-surface max-w-3xl mx-auto leading-relaxed"} dangerouslySetInnerHTML={{ __html: copy("aboutDescription") }} />
          </div>
          <div className={"grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"}>
            <div className={"flex flex-col items-center text-center group scroll-hidden scroll-stagger-1"}>
              <div className={"w-full h-40 md:w-40 md:h-48 mb-6 overflow-hidden relative rounded-lg transform transition-transform group-hover:scale-105 duration-500 border-2 border-secondary-fixed"}>
                <img alt={"Candra Febriyanto"} className={"w-full h-full object-cover"} src={"/images/candra.jpg"} />
                <div className={"absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"} />
              </div>
              <h4 className={"font-headline-lg text-[20px] text-inverse-surface"}>{"Candra Febriyanto "}</h4>
            </div>
          </div>
          <div className={"flex flex-col items-center text-center group scroll-hidden scroll-stagger-3"}>
            <div className={"w-full h-40 md:w-40 md:h-48 mb-6 overflow-hidden relative rounded-lg transform transition-transform group-hover:scale-105 duration-500 border-2 border-secondary-fixed"}>
              <img alt={"Ima Umiatul Chusnah"} className={"w-full h-full object-cover"} src={"/images/ima.jpg"} />
              <div className={"absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"} />
            </div>
            <h4 className={"font-headline-lg text-[20px] text-inverse-surface"}>{"Ima Umiatul Chusnah "}</h4>
          </div>
          <div className={"flex flex-col items-center text-center group scroll-hidden scroll-stagger-3"}>
            <div className={"w-full h-40 md:w-40 md:h-48 mb-6 overflow-hidden relative rounded-lg transform transition-transform group-hover:scale-105 duration-500 border-2 border-secondary-fixed"}>
              <img alt={"Hanydhar Rose Manicha"} className={"w-full h-full object-cover"} src={"/images/icha.jpg"} />
              <div className={"absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"} />
            </div>
            <h4 className={"font-headline-lg text-[20px] text-inverse-surface"}>{"Hanydhar Rose Manicha "}</h4>
          </div>
          <div className={"flex flex-col items-center text-center group scroll-hidden scroll-stagger-3"}>
            <div className={"w-full h-40 md:w-40 md:h-48 mb-6 overflow-hidden relative rounded-lg transform transition-transform group-hover:scale-105 duration-500 border-2 border-secondary-fixed"}>
              <img alt={"Maridho Anike Putri"} className={"w-full h-full object-cover"} src={"/images/anike.jpg"} />
              <div className={"absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"} />
            </div>
            <h4 className={"font-headline-lg text-[20px] text-inverse-surface"}>{"Maridho Anike Putri "}</h4>
          </div>
        </section>
      </main>
    </>
  );
}

export function LandingFooter() {
  const { copy } = useLanding();
  return (
    <>
      <footer className={"bg-surface-dim dark:bg-surface-dim w-full mt-auto border-t border-outline-variant/20 bg-surface-container-low shadow-[0px_-10px_30px_rgba(0,0,0,0.5)] z-50 relative"}>
        <div className={"flex flex-col md:flex-row justify-between items-center gap-gutter px-margin-desktop py-12 w-full max-w-container-max mx-auto"}>
          <div className={"flex items-center gap-4"}>
            <span className={"font-headline-lg text-headline-lg text-tertiary"}>{"MagicFlex"}</span>
          </div>
          <a href={"https://pdki-indonesia.dgip.go.id/detail/e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"} target={"_blank"} rel={"noopener noreferrer"}>
            <p className={"font-label-sm text-label-sm text-tertiary-fixed-dim text-center"}>{copy("© 2026 MagicFlex. Semua hak dilindungi.")}{" "}</p>
          </a>
          <nav className={"flex items-center gap-6"}>
            <a className={"font-label-sm text-label-sm text-on-tertiary-fixed-variant hover:text-tertiary-fixed transition-colors opacity-80 hover:opacity-100 transition-opacity"} href={"#"}>{"Privacy Scroll"}</a>
            <a className={"font-label-sm text-label-sm text-on-tertiary-fixed-variant hover:text-tertiary-fixed transition-colors opacity-80 hover:opacity-100 transition-opacity"} href={"#"}>{"Terms of Magic"}</a>
            <a className={"font-label-sm text-label-sm text-on-tertiary-fixed-variant hover:text-tertiary-fixed transition-colors opacity-80 hover:opacity-100 transition-opacity"} href={"#"}>{"Support Orb"}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export function LandingLessons() {
  const { language, section, activeLesson, closeLesson, answers, answerQuiz } = useLanding();
  return (
    <>
      <div id={"modal-justify-content"} role={"dialog"} className={activeLesson === "justify-content" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – justify-content"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"justify-content "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Konsep Dasar "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>
              {"Properti justify-content adalah kunci untuk mengontrol tata letak horizontal dalam flexbox. Properti ini memberikan kendali penuh atas cara elemen-elemen didistribusikan di sepanjang main axis container flex. "}
            </p>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-secondary mb-2 text-sm uppercase tracking-wider"}>{"Nilai-Nilai Properti "}</h3>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant"}>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-start"}</strong>
                {": Mengumpulkan elemen di awal container, seperti barisan yang dimulai dari garis start. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"center"}</strong>
                {": Menempatkan elemen di tengah container, menciptakan keseimbangan visual yang sempurna. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-end"}</strong>
                {": Mengumpulkan elemen di akhir container, memberikan tampilan yang unik. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"space-between"}</strong>
                {": Mendistribusikan elemen dengan jarak yang sama di antaranya, optimal untuk layout yang rapi. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"space-around"}</strong>
                {": Memberikan ruang di sekitar setiap elemen, menciptakan tampilan yang lebih bernapas. "}
              </li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Tantangan Pengetahuan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Bayangkan Anda sedang membuat navigasi website dengan beberapa tombol yang perlu didistribusikan merata tanpa jarak di ujung-ujungnya. Properti justify-content manakah yang paling tepat? "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["justify-content"], "a", "b")}>
                <input type={"radio"} name={"justify"} value={"a"} className={"mr-2 accent-primary"} checked={answers["justify-content"]?.value === "a"} onChange={() => answerQuiz("justify-content", "a")} />
                {"A. space-around - memberikan ruang di sekeliling setiap tombol "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["justify-content"], "b", "b")}>
                <input type={"radio"} name={"justify"} value={"b"} className={"mr-2 accent-primary"} checked={answers["justify-content"]?.value === "b"} onChange={() => answerQuiz("justify-content", "b")} />
                {"B. space-between - mendistribusikan tombol dengan jarak sama tanpa ruang di ujung "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["justify-content"], "c", "b")}>
                <input type={"radio"} name={"justify"} value={"c"} className={"mr-2 accent-primary"} checked={answers["justify-content"]?.value === "c"} onChange={() => answerQuiz("justify-content", "c")} />
                {"C. space-evenly - membagi ruang sama rata termasuk di ujung "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["justify-content"], "d", "b")}>
                <input type={"radio"} name={"justify"} value={"d"} className={"mr-2 accent-primary"} checked={answers["justify-content"]?.value === "d"} onChange={() => answerQuiz("justify-content", "d")} />
                {"D. flex-center - memusatkan semua tombol di tengah "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["justify-content"]}>
                <p className={"answer-status font-bold text-center " + (answers["justify-content"]?.value === "b" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["justify-content"]?.value === "b")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["justify-content"]?.revealed}>{"Jawaban yang benar: B. space-between "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-align-items"} role={"dialog"} className={activeLesson === "align-items" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – align-items"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"align-items "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>
              {"Properti align-items mengatur perataan elemen secara vertikal dalam container flex. "}
            </p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-start:"}</strong>
                {"Elemen diratakan di atas container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"center:"}</strong>
                {" Elemen diratakan di tengah vertikal. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-end:"}</strong>
                {" Elemen diratakan di bawah container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"stretch:"}</strong>
                {" Elemen diregangkan memenuhi tinggi container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"baseline:"}</strong>
                {" Elemen diratakan berdasarkan baseline teks. "}
              </li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Nilai align-items apa yang harus digunakan agar elemen mengisi seluruh tinggi container secara otomatis? "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-items"], "a", "c")}>
                <input type={"radio"} name={"align"} value={"a"} className={"mr-2 accent-primary"} checked={answers["align-items"]?.value === "a"} onChange={() => answerQuiz("align-items", "a")} />
                {"A. flex-fill "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-items"], "b", "c")}>
                <input type={"radio"} name={"align"} value={"b"} className={"mr-2 accent-primary"} checked={answers["align-items"]?.value === "b"} onChange={() => answerQuiz("align-items", "b")} />
                {"B. full-height "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-items"], "c", "c")}>
                <input type={"radio"} name={"align"} value={"c"} className={"mr-2 accent-primary"} checked={answers["align-items"]?.value === "c"} onChange={() => answerQuiz("align-items", "c")} />
                {"C. stretch "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-items"], "d", "c")}>
                <input type={"radio"} name={"align"} value={"d"} className={"mr-2 accent-primary"} checked={answers["align-items"]?.value === "d"} onChange={() => answerQuiz("align-items", "d")} />
                {"D. extend "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["align-items"]}>
                <p className={"answer-status font-bold text-center " + (answers["align-items"]?.value === "c" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["align-items"]?.value === "c")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["align-items"]?.revealed}>{"Jawaban yang benar: C. stretch "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-flex-direction"} role={"dialog"} className={activeLesson === "flex-direction" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – flex-direction"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"flex-direction "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>{"Properti flex-direction menentukan arah penyusunan elemen dalam container flex. "}</p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"row:"}</strong>
                {" Elemen disusun horizontal dari kiri ke kanan. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"row-reverse:"}</strong>
                {"Elemen disusun horizontal dari kanan ke kiri. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"column:"}</strong>
                {" Elemen disusun vertikal dari atas ke bawah. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"column-reverse:"}</strong>
                {"Elemen disusun vertikal dari bawah ke atas. "}
              </li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Untuk membuat layout vertikal dari atas ke bawah, flex-direction apa yang harus digunakan? "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-direction"], "a", "c")}>
                <input type={"radio"} name={"direction"} value={"a"} className={"mr-2 accent-primary"} checked={answers["flex-direction"]?.value === "a"} onChange={() => answerQuiz("flex-direction", "a")} />
                {"A. vertical "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-direction"], "b", "c")}>
                <input type={"radio"} name={"direction"} value={"b"} className={"mr-2 accent-primary"} checked={answers["flex-direction"]?.value === "b"} onChange={() => answerQuiz("flex-direction", "b")} />
                {"B. row "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-direction"], "c", "c")}>
                <input type={"radio"} name={"direction"} value={"c"} className={"mr-2 accent-primary"} checked={answers["flex-direction"]?.value === "c"} onChange={() => answerQuiz("flex-direction", "c")} />
                {"C. column "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-direction"], "d", "c")}>
                <input type={"radio"} name={"direction"} value={"d"} className={"mr-2 accent-primary"} checked={answers["flex-direction"]?.value === "d"} onChange={() => answerQuiz("flex-direction", "d")} />
                {"D. top-bottom "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["flex-direction"]}>
                <p className={"answer-status font-bold text-center " + (answers["flex-direction"]?.value === "c" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["flex-direction"]?.value === "c")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["flex-direction"]?.revealed}>{"Jawaban yang benar: C. column "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-order"} role={"dialog"} className={activeLesson === "order" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – order"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"order "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>{"Properti order mengatur urutan tampilan elemen flex tanpa mengubah HTML. "}</p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>{"Menggunakan nilai angka (positif atau negatif)."}</li>
              <li>{"Nilai lebih kecil tampil lebih dulu."}</li>
              <li>{"Nilai default adalah 0."}</li>
              <li>{"Berguna untuk responsive layout."}</li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>{"Jika ada 3 elemen dengan order: 2, -1, dan 1, urutan tampilan yang benar adalah: "}</p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["order"], "a", "b")}>
                <input type={"radio"} name={"order"} value={"a"} className={"mr-2 accent-primary"} checked={answers["order"]?.value === "a"} onChange={() => answerQuiz("order", "a")} />
                {"A. 2, 1, -1 "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["order"], "b", "b")}>
                <input type={"radio"} name={"order"} value={"b"} className={"mr-2 accent-primary"} checked={answers["order"]?.value === "b"} onChange={() => answerQuiz("order", "b")} />
                {"B. -1, 1, 2 "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["order"], "c", "b")}>
                <input type={"radio"} name={"order"} value={"c"} className={"mr-2 accent-primary"} checked={answers["order"]?.value === "c"} onChange={() => answerQuiz("order", "c")} />
                {"C. 1, 2, -1 "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["order"], "d", "b")}>
                <input type={"radio"} name={"order"} value={"d"} className={"mr-2 accent-primary"} checked={answers["order"]?.value === "d"} onChange={() => answerQuiz("order", "d")} />
                {"D. 2, -1, 1 "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["order"]}>
                <p className={"answer-status font-bold text-center " + (answers["order"]?.value === "b" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["order"]?.value === "b")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["order"]?.revealed}>{"Jawaban yang benar: B. -1, 1, 2 "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-align-self"} role={"dialog"} className={activeLesson === "align-self" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – align-self"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"align-self "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>
              {"Properti align-self mengatur perataan individual elemen, menimpa align-items container. "}
            </p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"auto:"}</strong>
                {" Mengikuti align-items container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-start:"}</strong>
                {"Elemen diratakan di atas. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"center:"}</strong>
                {" Elemen diratakan di tengah. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-end:"}</strong>
                {" Elemen diratakan di bawah. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"stretch:"}</strong>
                {" Elemen diregangkan. "}
              </li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Jika ingin satu elemen berada di tengah vertikal sementara yang lain mengikuti align-items container, nilai align-self apa yang digunakan? "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-self"], "a", "b")}>
                <input type={"radio"} name={"align-self"} value={"a"} className={"mr-2 accent-primary"} checked={answers["align-self"]?.value === "a"} onChange={() => answerQuiz("align-self", "a")} />
                {"A. middle "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-self"], "b", "b")}>
                <input type={"radio"} name={"align-self"} value={"b"} className={"mr-2 accent-primary"} checked={answers["align-self"]?.value === "b"} onChange={() => answerQuiz("align-self", "b")} />
                {"B. center "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-self"], "c", "b")}>
                <input type={"radio"} name={"align-self"} value={"c"} className={"mr-2 accent-primary"} checked={answers["align-self"]?.value === "c"} onChange={() => answerQuiz("align-self", "c")} />
                {"C. vertical-center "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-self"], "d", "b")}>
                <input type={"radio"} name={"align-self"} value={"d"} className={"mr-2 accent-primary"} checked={answers["align-self"]?.value === "d"} onChange={() => answerQuiz("align-self", "d")} />
                {"D. self-center "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["align-self"]}>
                <p className={"answer-status font-bold text-center " + (answers["align-self"]?.value === "b" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["align-self"]?.value === "b")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["align-self"]?.revealed}>{"Jawaban yang benar: B. center "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-flex-wrap"} role={"dialog"} className={activeLesson === "flex-wrap" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – flex-wrap"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"flex-wrap "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>
              {"Properti flex-wrap menentukan apakah elemen flex akan pindah baris ketika tidak cukup ruang. "}
            </p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"nowrap:"}</strong>
                {" Elemen tetap dalam satu baris (default). "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"wrap:"}</strong>
                {" Elemen pindah ke baris baru bila perlu. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"wrap-reverse:"}</strong>
                {"Elemen pindah ke baris baru dengan urutan terbalik. "}
              </li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Nilai flex-wrap apa yang harus digunakan agar elemen otomatis pindah ke baris baru saat container terlalu sempit? "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-wrap"], "a", "c")}>
                <input type={"radio"} name={"wrap"} value={"a"} className={"mr-2 accent-primary"} checked={answers["flex-wrap"]?.value === "a"} onChange={() => answerQuiz("flex-wrap", "a")} />
                {"A. auto-wrap "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-wrap"], "b", "c")}>
                <input type={"radio"} name={"wrap"} value={"b"} className={"mr-2 accent-primary"} checked={answers["flex-wrap"]?.value === "b"} onChange={() => answerQuiz("flex-wrap", "b")} />
                {"B. break "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-wrap"], "c", "c")}>
                <input type={"radio"} name={"wrap"} value={"c"} className={"mr-2 accent-primary"} checked={answers["flex-wrap"]?.value === "c"} onChange={() => answerQuiz("flex-wrap", "c")} />
                {"C. wrap "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-wrap"], "d", "c")}>
                <input type={"radio"} name={"wrap"} value={"d"} className={"mr-2 accent-primary"} checked={answers["flex-wrap"]?.value === "d"} onChange={() => answerQuiz("flex-wrap", "d")} />
                {"D. new-line "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["flex-wrap"]}>
                <p className={"answer-status font-bold text-center " + (answers["flex-wrap"]?.value === "c" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["flex-wrap"]?.value === "c")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["flex-wrap"]?.revealed}>{"Jawaban yang benar: C. wrap "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-flex-flow"} role={"dialog"} className={activeLesson === "flex-flow" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – flex-flow"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"flex-flow "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>{"Properti flex-flow adalah shorthand untuk flex-direction dan flex-wrap. "}</p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>
                <strong>{"flex-flow: [direction] [wrap]"}</strong>
              </li>
              <li>{"Contoh: flex-flow: row wrap"}</li>
              <li>{"Contoh: flex-flow: column nowrap"}</li>
              <li>{"Lebih efisien daripada menulis dua properti terpisah."}</li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Penulisan flex-flow yang benar untuk membuat layout vertikal dengan pembungkusan adalah: "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-flow"], "a", "b")}>
                <input type={"radio"} name={"flow"} value={"a"} className={"mr-2 accent-primary"} checked={answers["flex-flow"]?.value === "a"} onChange={() => answerQuiz("flex-flow", "a")} />
                {"A. flex-flow: vertical wrap "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-flow"], "b", "b")}>
                <input type={"radio"} name={"flow"} value={"b"} className={"mr-2 accent-primary"} checked={answers["flex-flow"]?.value === "b"} onChange={() => answerQuiz("flex-flow", "b")} />
                {"B. flex-flow: column wrap "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-flow"], "c", "b")}>
                <input type={"radio"} name={"flow"} value={"c"} className={"mr-2 accent-primary"} checked={answers["flex-flow"]?.value === "c"} onChange={() => answerQuiz("flex-flow", "c")} />
                {"C. flex-flow: down wrap "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["flex-flow"], "d", "b")}>
                <input type={"radio"} name={"flow"} value={"d"} className={"mr-2 accent-primary"} checked={answers["flex-flow"]?.value === "d"} onChange={() => answerQuiz("flex-flow", "d")} />
                {"D. flex-flow: column-wrap "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["flex-flow"]}>
                <p className={"answer-status font-bold text-center " + (answers["flex-flow"]?.value === "b" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["flex-flow"]?.value === "b")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["flex-flow"]?.revealed}>{"Jawaban yang benar: B. flex-flow: column wrap "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-align-content"} role={"dialog"} className={activeLesson === "align-content" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – align-content"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"align-content "}</h2>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-primary mb-2 text-sm uppercase tracking-wider"}>{"Penjelasan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed text-sm"}>
              {"Properti align-content mengatur jarak antar baris dalam container flex multi-baris. "}
            </p>
            <ul className={"list-disc list-inside space-y-2 text-sm text-on-surface-variant mt-2"}>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-start:"}</strong>
                {"Baris dikumpulkan di awal container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"center:"}</strong>
                {" Baris dikumpulkan di tengah container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"flex-end:"}</strong>
                {" Baris dikumpulkan di akhir container. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"space-between:"}</strong>
                {"Baris didistribusikan merata. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"space-around:"}</strong>
                {"Baris dengan jarak sama di sekitarnya. "}
              </li>
              <li>
                <strong className={"text-secondary-fixed-dim"}>{"stretch:"}</strong>
                {" Baris diregangkan memenuhi container. "}
              </li>
            </ul>
          </div>
          <div className={"modal-section mb-6 bg-surface-container-high/40 p-4 rounded-lg border border-outline-variant/20"}>
            <h3 className={"font-bold text-tertiary mb-2 text-sm uppercase tracking-wider"}>{"Soal Latihan "}</h3>
            <p className={"text-on-surface-variant leading-relaxed mb-4 text-sm"}>
              {"Nilai align-content apa yang membuat jarak sama antar baris, termasuk di atas dan bawah container? "}
            </p>
            <form className={"quiz-form space-y-3"} onSubmit={(event) => event.preventDefault()}>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-content"], "a", "a")}>
                <input type={"radio"} name={"align-content"} value={"a"} className={"mr-2 accent-primary"} checked={answers["align-content"]?.value === "a"} onChange={() => answerQuiz("align-content", "a")} />
                {"A. space-around "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-content"], "b", "a")}>
                <input type={"radio"} name={"align-content"} value={"b"} className={"mr-2 accent-primary"} checked={answers["align-content"]?.value === "b"} onChange={() => answerQuiz("align-content", "b")} />
                {"B. space-between "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-content"], "c", "a")}>
                <input type={"radio"} name={"align-content"} value={"c"} className={"mr-2 accent-primary"} checked={answers["align-content"]?.value === "c"} onChange={() => answerQuiz("align-content", "c")} />
                {"C. distribute "}
              </label>
              <label className={"block cursor-pointer p-3 rounded-lg bg-background hover:bg-surface-bright/20 border border-outline-variant/30 transition-all duration-200" + quizOption(answers["align-content"], "d", "a")}>
                <input type={"radio"} name={"align-content"} value={"d"} className={"mr-2 accent-primary"} checked={answers["align-content"]?.value === "d"} onChange={() => answerQuiz("align-content", "d")} />
                {"D. even-spacing "}
              </label>
              <div className={"quiz-feedback p-3 rounded-lg mt-3 text-center text-sm font-semibold"} aria-live={"polite"} hidden={!answers["align-content"]}>
                <p className={"answer-status font-bold text-center " + (answers["align-content"]?.value === "a" ? "text-green-400" : "text-red-400")}>{quizStatus(language, answers["align-content"]?.value === "a")}</p>
                <p className={"answer-hint text-green-400 mt-1"} hidden={!answers["align-content"]?.revealed}>{"Jawaban yang benar: A. space-around "}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div id={"modal-handout"} role={"dialog"} className={activeLesson === "handout" ? "modal show" : "modal"} onClick={(event) => { if (event.target === event.currentTarget) closeLesson(); }} aria-label={"Flexbox – handout"} aria-modal={true}>
        <div className={"modal-content relative bg-surface-container border border-outline-variant/30 rounded-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl text-on-surface"}>
          <button className={"close absolute top-4 right-4 text-on-surface-variant hover:text-secondary cursor-pointer text-3xl font-bold bg-surface-bright/20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90"} type={"button"} aria-label={language === "en" ? "Close" : "Tutup"} onClick={closeLesson}>{"×"}</button>
          <h2 className={"font-headline-lg text-headline-lg text-secondary-fixed-dim mb-4 border-b border-outline-variant/30 pb-2"}>{"📖 Bahan Ajar Flexbox "}</h2>
          <p className={"text-on-surface-variant leading-relaxed mb-6 text-sm"}>
            {"Jelajahi ringkasan materi Flexbox lengkap untuk memperkuat pemahamanmu. Kamu bisa gunakan Bahan Ajar ini sebagai panduan cepat saat bermain game MagicFlex. "}
          </p>
          <div className={"pdf-viewer border border-outline-variant/50 rounded-lg overflow-hidden mb-6"}>
            <object data={"/images/Handout Magicflex Flexbox CSS.pdf"} type={"application/pdf"} width={"100%"} height={"600px"}>
              <p className={"p-6 text-center text-on-surface-variant text-sm"}>
                {"Browser Anda tidak mendukung tampilan PDF langsung. "}
                <a href={"/images/Handout Magicflex Flexbox CSS.pdf"} target={"_blank"} className={"text-primary hover:underline font-semibold"}>{"Klik di sini untuk membuka PDF"}</a>
              </p>
            </object>
          </div>
          <div className={"flex items-center gap-4 justify-end"}>
            <a href={"/images/Handout Magicflex Flexbox CSS.pdf"} download className={"bg-surface-bright text-on-surface font-semibold px-6 py-3 rounded-lg border border-outline-variant/50 shadow-md hover:bg-surface-container-highest transition-all duration-300"}>{"💾 Unduh PDF "}</a>
            <a href={"/images/Handout Magicflex Flexbox CSS.pdf"} target={"_blank"} className={"bg-primary-container text-on-primary-container font-semibold px-6 py-3 rounded-lg border border-primary/30 shadow-lg hover:bg-primary hover:text-on-primary transition-all duration-300"}>{"🔍 Buka di Tab Baru "}</a>
          </div>
        </div>
      </div>
    </>
  );
}
