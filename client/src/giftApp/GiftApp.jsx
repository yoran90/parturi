import React from 'react'
import { CgCloseO } from "react-icons/cg";
import { FaArrowsAltV } from "react-icons/fa";
import { GiRazor } from "react-icons/gi";

const GiftApp = ({ close}) => {
  return (
    <div className='fixed top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-center bg-black/80'>
      <div className='md:w-full bg-white border border-slate-300 shadow-2xl pb-6 w-[98%] max-w-xl relative rounded overflow-hidden'>
        <div className='flex flex-col items-center justify-center w-full relative'>
        <button onClick={close} className='absolute top-1 right-1 cursor-pointer'>
          <CgCloseO className='text-2xl text-red-800' />
        </button>
          <div className="flex w-full px-1 py-2 overflow-x-auto mt-5 snap-x- snap-mandatory scrollbar-hide gap-2">
            <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-black">
              <div className="flex w-full items-center justify-center px-4 h-full">
                <div className="flex flex-col justify-center gap-2 w-50">
                  <h1 className="text-amber-400 border-amber-400">RAZOR PARTURI</h1>
                  <hr className="border-white/30 w-30" />
                  <p className="text-white text-sm">050 501 1350</p>
                  <div className="flex flex-col text-white text-xs">
                    <small>Vuotie 45</small>
                    <small> 0980 Helsinki</small>
                  </div>
                  <div className="flex flex-col text-white text-xs">
                    <small>Vuossari</small>
                    <small>Kauppakeskus Columbus</small>
                    <small>Lidlin vastapäätä</small>
                  </div>
                  <div className="flex flex-col text-white text-xs">
                    <small>Ma-Pe 09-20  ●  La 09-19</small>
                    <small> Su 10-18</small>
                  </div>
                </div>
                <div className="w-[0.5px] h-full bg-white/20"></div>
                <div className="flex flex-col w-50 items-center justify-center p-2">
                  <div className="flex items-center text-amber-400">
                    <img src="https://columbus.fi/wp-content/uploads/2024/02/Razor.png" alt="razor" className="w-full h-full" />
                  </div>
                  <p className="text-amber-400 border-b border-amber-400">LAHJAKORTTI</p>
                </div>
              </div>

            </div>
            <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-white shadow border border-slate-200">
              <div className="flex flex-col w-full h-full items-center justify-center ">
                  <img src="https://columbus.fi/wp-content/uploads/2024/02/Razor.png" alt="razor" className="w-50 h-full rounded-md" />
                </div>
            </div>
            <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-white shadow border border-slate-200">
              <div className="flex flex-col justify-center ml-22 gap-2.5 w-50 h-full bg-black py-2 px-4 rounded-md">
                  <h1 className="text-amber-400 border-amber-400">RAZOR PARTURI</h1>
                  <hr className="border-white/30 w-32" />
                  <p className="text-white text-sm">050 501 1350</p>
                  <div className="flex flex-col text-white text-sm">
                    <small>Vuotie 45</small>
                    <small> 0980 Helsinki</small>
                  </div>
                  <div className="flex flex-col text-white text-sm whitespace-pre-line">
                    <small>Vuossari</small>
                    <small>Kauppakeskus Columbus</small>
                    <small>Lidlin vastapäätä</small>
                  </div>
                  <div className="flex flex-col text-white text-sm">
                    <small>Ma-Pe 09-20  ●  La 09-19</small>
                    <small> Su 10-18</small>
                  </div>
                </div>
            </div>
            <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-white shadow border border-slate-200">
              <div className="flex w-full items-center justify-center px-4 h-full">
                <div className="flex flex-col justify-center gap-3 w-[50%]">
                  <h1 className="text-black">LAHJAKORTTI</h1>
                  <div className="flex flex-col text-black text-xs">
                    <p>Saaja</p>
                    <hr className="border-black/40 w-32 mt-4" />
                  </div>
                  <div className="flex flex-col text-black text-xs">
                    <p>Lahjakortin arvo / palvelu</p>
                    <hr className="border-black/40 w-32 mt-4" />
                  </div>
                  <div className="flex flex-col text-black text-xs">
                    <p>Voimassa asti</p>
                    <hr className="border-black/40 w-32 mt-4" />
                  </div>
                  <div className="flex flex-col text-black text-xs mt-2">
                    <p>RAZOR PARTURI</p>
                  </div>
                  
                  
                </div>
                <div className="w-[0.5px] overflow-hidden z-50 h-full bg-black/10"></div>
                <div className="w-[50%]">
                  
                  <img src="https://m.media-amazon.com/images/I/51fdC2fKJeL.jpg" alt="razor" className="-scale-x-100 rotate-55 rounded-full w-full" />
                  
                </div>
              </div>

            </div>
            <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-white shadow border border-slate-200">
              <div className="flex w-full items-center justify-center px-4 h-full">
                <div className="flex flex-col justify-center px-4 gap-3 h-full w-[60%] border  border-slate-200 rounded-md">
                  <h1 className="text-black">LAHJAKORTTI</h1>
                  <div className="flex flex-col text-black text-xs">
                    <p>Saaja</p>
                    <hr className="border-black/40 w-32 mt-4" />
                  </div>
                  <div className="flex flex-col text-black text-xs">
                    <p>Lahjakortin arvo / palvelu</p>
                    <hr className="border-black/40 w-32 mt-4" />
                  </div>
                  <div className="flex flex-col text-black text-xs">
                    <p>Voimassa asti</p>
                    <hr className="border-black/40 w-32 mt-4" />
                  </div>
                  <div className="flex flex-col text-black text-xs mt-2">
                    <p>RAZOR PARTURI</p>
                  </div>
                  
                  
                </div>
              </div>

            </div>
            <div className="w-[95%] flex-none snap-center h-62 shrink-0 rounded-md bg-white shadow border border-slate-50">
              <div className="flex w-full items-center justify-center px-4 h-full">
               
                <div className="w-[50%] border h-full items-center justify-center flex border-slate-200 rounded-md">
                  
                  <img src="https://m.media-amazon.com/images/I/51fdC2fKJeL.jpg" alt="razor" className="-scale-x-100 rotate-55 rounded-full w-full" />
                  
                </div>
              </div>

            </div>
            
            
          </div>          
        </div>

        {/* text */}
        <div className='flex flex-col  w-full h-96 overflow-y-auto mt-8 px-4 gap-5 text-slate-600 text-sm leading.5'>
          <h1 className='text-2xl font-semibold text-slate-600 mb-2 flex items-center gap-1.5'>Lahjakortti <FaArrowsAltV /></h1>
          <p>🎁 Anna lahjaksi uusi tyyli ja hyvä fiilis! ✂️💈</p>
          <p>Haluatko ilahduttaa ystävää, puolisoa, perheenjäsentä tai vaikka työkaveria? Meiltä saat lahjakortin parturipalveluihin, joka sopii täydellisesti lahjaksi jokaiseen tilanteeseen.</p>
          <p>Lahjakortin voit ostaa helposti suoraan meidän liikkeestämme. Tule käymään paikan päällä, niin autamme mielellämme sopivan lahjakortin kanssa.</p>
          <p>✨ Lahjakortti on helppo ja mieluinen lahja – anna läheisellesi mahdollisuus nauttia hyvästä palvelusta ja uudesta tyylistä!</p>
          <p>📍 Lahjakortit saatavilla meidän liikkeestämme.</p>
          <p>Tervetuloa hakemaan omasi! ❤️</p>
        </div>
      </div>
    </div>
  )
}

export default GiftApp