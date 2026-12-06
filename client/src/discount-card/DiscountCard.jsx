import React from 'react'
import { CgCloseO } from "react-icons/cg";

const DiscountCard = ({ close }) => {
  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-center bg-black/80'>
      <div className='md:w-full bg-white border border-slate-300 shadow-2xl pb-6 w-[98%] max-w-xl relative rounded overflow-hidden'>
         <div className='flex flex-col items-center justify-center w-full relative'>
                <button onClick={close} className='absolute top-1 right-1 cursor-pointer'>
                  <CgCloseO className='text-2xl text-red-800' />
                </button>
                  <div className="flex w-full px-1 py-2 overflow-x-auto mt-5 snap-x- snap-mandatory scrollbar-hide gap-2">
                    <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-black shadow border border-slate-200">
                      <div className="flex flex-col justify-center items-center w-full  px-4 h-full">
                        <h1 className="text-amber-500 text-xl font-bold">LEIMAKORTTI</h1>
                        <div className="flex flex-col">
                          <div className="flex gap-4 mt-2">
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-bold border-2 border-amber-400">1</div>
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-bold border-2 border-amber-400">2</div>
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-bold border-2 border-amber-400">3</div>
                          </div>
                          <div className="flex gap-4 mt-2">
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-bold border-2 border-amber-400">4</div>
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-bold border-2 border-amber-400">5</div>
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-bold border-2 border-amber-400">-50%</div>
                          </div>
                          
                        </div>
                        <hr className="border-amber-400 w-full mt-2 mb-2" />
                        <p className="text-white text-sm">Joka kuudes houstenleikkaus -50%</p>
                      </div>
        
                    </div>

                    <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-black">
                      <div className="flex w-full items-center justify-center px-4 h-full">
                        <div className="flex flex-col w-50 items-center justify-center p-2">
                          <div className="flex items-center text-amber-400">
                            <img src="https://columbus.fi/wp-content/uploads/2024/02/Razor.png" alt="razor" className="w-full h-full" />
                          </div>
                          <p className="text-amber-400 border-b border-amber-400">LAHJAKORTTI</p>
                        </div>
                         <div className="w-[0.5px] h-48 bg-amber-400"></div>
                        <div className="flex flex-col px-4 justify-center gap-2 w-50">
                          <h1 className="text-amber-400 border-amber-400">RAZOR PARTURI</h1>
                          <hr className="border-white/30 w-30" />
                          <p className="text-white text-sm">050 501 1350</p>
                          <div className="flex flex-col text-white text-xs">
                            <small>Vuotie 45</small>
                            <small> 0980 Helsinki</small>
                          </div>
                          <div className="flex flex-col border-b border-amber-400 py-1 text-white text-xs">
                            <small>Vuossari</small>
                            <small>Kauppakeskus Columbus</small>
                            <small>Lidlin vastapäätä</small>
                          </div>
                          <div className="flex flex-col text-white text-xs">
                            <small>Ma-Pe 09-20  ●  La 09-19</small>
                            <small> Su 10-18</small>
                          </div>
                        </div>  
                      </div>
                    </div>
                   
                    
                  </div>          
                </div>

        {/* text */}
                <div className='flex flex-col  w-full h-96 overflow-y-auto mt-8 px-4 gap-5 text-slate-600 text-sm leading.5'>
                  <div className='flex flex-col '>
                    <h1 className='text-lg font-semibold text-slate-600 flex items-center '>✂️ RAZOR PARTURI ✂️</h1>
                    <h1 className='text-lg font-semibold text-slate-600 mb-2 flex items-center '>🔥 LEIMAKORTTIUUTUUS! 🔥</h1>
                  </div>
                  <p>Hyvät asiakkaamme! Meillä Razor Parturilla haluamme palkita uskollisia asiakkaitamme ja kiittää teitä siitä, että valitsette meidät kerta toisensa jälkeen hiustenne luottopaikaksi. ❤️</p>
                  <p>Nyt jokainen hiustenleikkauskerta kannattaa entistä enemmän!</p>
                  <p>💈 JOKA 6. HIUSTENLEIKKAUS – 50 % ALENNUKSELLA!</p>
                  <div>
                    <p>Näin se toimii:</p>
                    <div className='flex flex-col gap-2 mt-2 ml-4'>
                      <div className='flex gap-1'>
                        <p>◉</p>
                        <p> Jokaisesta hiustenleikkauksesta saat yhden leiman leimakorttiisi.</p>
                      </div>
                      <div className='flex gap-1'>
                        <p>◉</p>
                        <p> Kun olet kerännyt 5 leimaa, saat kuudennesta hiustenleikkauksesta huikean 50 % alennuksen!</p>
                      </div>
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