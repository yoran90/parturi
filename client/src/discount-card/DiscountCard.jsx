import React from 'react'

const DiscountCard = () => {
  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-center bg-black/80'>
      <div className='md:w-full bg-white border border-slate-300 shadow-2xl pb-6 w-[98%] max-w-xl relative rounded overflow-hidden'>

        {/* text */}
                <div className='flex flex-col  w-full h-96 overflow-y-auto mt-8 px-4 gap-5 text-slate-600 text-sm leading.5'>
                  <h1 className='text-2xl font-semibold text-slate-600 mb-2 flex items-center gap-1.5'>✂️ RAZOR PARTURI – LEIMAKORTTIUUTUUS! 🔥</h1>
                  <p>Hyvät asiakkaamme! Meillä Razor Parturilla haluamme palkita uskollisia asiakkaitamme ja kiittää teitä siitä, että valitsette meidät kerta toisensa jälkeen hiustenne luottopaikaksi. ❤️</p>
                  <p>Nyt jokainen hiustenleikkauskerta kannattaa entistä enemmän!</p>
                  <p>💈 JOKA 6. HIUSTENLEIKKAUS – 50 % ALENNUKSELLA!</p>
                  <div>
                    <p>Näin se toimii:</p>
                    <div>
                      <p>Jokaisesta hiustenleikkauksesta saat yhden leiman leimakorttiisi.</p>
                      <p>Kun olet kerännyt 5 leimaa, saat kuudennesta hiustenleikkauksesta huikean 50 % alennuksen!</p>
                    </div>
                  </div>
                  <p>Mitä enemmän käyt meillä, sitä enemmän säästät! Haluamme tarjota teille laadukasta palvelua, tyylikkäitä hiusmalleja ja entistä enemmän syitä tulla uudelleen.</p>
                  <p>Tule siis nauttimaan hyvästä palvelusta, raikkaasta tyylistä ja samalla keräämään leimoja kohti seuraavaa alennustasi!</p>
                  <p>📍 Razor Parturi – sinun tyylisi, meidän ammattitaitomme!</p>
                  <p>Kiitos, että käytätte palveluitamme ja olette osa Razor Parturin asiakaskuntaa. Nähdään parturissa! 💈🔥</p>
                </div>
      </div>
    </div>
  )
}

export default DiscountCard