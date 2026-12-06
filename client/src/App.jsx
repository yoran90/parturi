import React, { useRef, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import Etusivut from './pages/Etusivut'
import PalvelutHinta from './pages/PalvelutHinta'
import Galleria from './pages/Galleria'
import Tuote from './pages/Tuote'
import Yhteystiedot from './pages/Yhteystiedot'
import TuoateSivu from './pages/TuoateSivu'
import Home from './admin/Home'
import ImageVideo from './admin/pages/ImageVideo'
import AddInformation from './admin/pages/AddInformation'
import ImagevideoDisplay from './admin/pages/ImagevideoDisplay'
import AddPrice from './admin/pages/AddPrice'
import AddGalleriImage from './admin/pages/AddGalleriImage'
import Sidebar from './admin/Sidebar'
import DisplayGalleryImage from './admin/pages/DisplayGalleryImage'
import AddProduct from './admin/pages/AddProduct'
import DisplayProduct from './admin/pages/DisplayProduct'
import AdminPageText from './admin/pages/AdminPageText'
import Meistä from './pages/Meistä'
import Login from './admin/pages/Login'
import ProtectRoute from './admin/ProtectRoute'
import NoFoundPage from './NoFound/NoFoundPage'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { checkAdminAuth } from './store/admin-auth'
import UnAuthPage from './unauth-page/UnAuthPage'
import AddHeaderLogo from './admin/pages/AddHeaderLogo'
import AddAboutUs from './admin/pages/AddAboutUs'
import TitleForPages from './admin/pages/TitleForPages'
import Kirjaudu from './pages/user-login/Kirjaudu'
import Register from './pages/user-login/Register'
import MyAccount from './admin/pages/MyAccount'
import AllUsers from './admin/pages/AllUsers'
import EditUser from './admin/pages/EditUser'
import { userMiddleware } from './store/user-auth'
import ProfileUser from './pages/ProfileUser'
import ProtectUserRoute from './pages/protectUser/ProtectUserRoute'
import OpinionUser from './pages/opinion/OpinionUser'
import UserProfile from './pages/UserProfile'
import AllReviews from './admin/pages/AllReviews'
import SingleReview from './admin/pages/SingleReview'
import AddReview from './admin/pages/AddReview'
import ResetPassword from './pages/forgot-password/ResetPassword'
import ForgotPassword from './pages/forgot-password/ForgotPassword'
import VerifyEmail from './pages/verifyEmail/VerifyEmail'
import AdminForgotPassword from './admin/pages/forgotPassword/AdminForgotPassword'
import AdminResetPasssword from './admin/pages/forgotPassword/AdminResetPasssword'
import AdminVerifyEmail from './admin/pages/verifyEmail/AdminVerifyEmail'
import UserLayout from './User-Layouts/UserLayout'
import AdminLayout from './Admin-Layouts/AdminLayout'
import AuthLayout from './User-Layouts/Register-Login/AuthLayout'
import { FaBriefcase, FaCalendarAlt, FaEnvelope, FaGift, FaPhone } from "react-icons/fa";
import razorLogo from './assets/Razor.png'
import ScrollToTop from './Scroll-to-top/ScrollToTop'
import FeedBack from './feedBack/FeedBack'
import { IoChatbubbleEllipsesSharp } from "react-icons/io5";
import DisplayFeedBack from './admin/pages/DisplayFeedBack'
import Calendar from './components/calendar/Calendar'
import { BsQuestion } from "react-icons/bs";
import Question from './question/Question'
import DisplayQuestions from './admin/pages/DisplayQuestions'
import GetSingleQuestion from './admin/pages/GetSingleQuestion'
import { FcGoogle } from "react-icons/fc";
import { FaMapPin } from "react-icons/fa";
import { TbAppsFilled } from "react-icons/tb";
import JobApplication from './pages/Job-Application/JobApplication'
import { GiRazor } from "react-icons/gi";
import PriceApp from './price/PriceApp'
import GiftApp from './giftApp/GiftApp'
import { MdCookie } from "react-icons/md";
import CookieBanner from './cookie-banner/CookieBanner'
import { IoTimeSharp } from "react-icons/io5";
import Hours from './open-hours/Hours'
import { TiWeatherDownpour } from "react-icons/ti";
import WeatherWorld from './weather/WeatherWorld'
import FrequentlyQuestion from './F&Q/FrequentlyQuestion'
import { RiDiscountPercentFill } from "react-icons/ri";
import DiscountCard from './discount-card/DiscountCard'


const App = () => {

  const { isAuthenticated, loading, admin } = useSelector((state) => state.adminAuth);
  const { isAuthenticated: userIsAuthenticated, user } = useSelector((state) => state.userAuth);
  const [firstHitLoading, setFirstHitLoading] = useState(true);  //! this tiny trick if backen slow to load


  const location = useLocation();


  const [openFloatingMenu, setOpenFloatingMenu] = useState(false);
  const[openPriceApp, setOpenPriceApp] = useState(false);
  const [openGiftApp, setOpenGiftApp] = useState(false);
  const [openCookieBanner, setOpenCookieBanner] = useState(false);
  const [openHours, setOpenHours] = useState(false);
  const [openWeatherWorldApp, setOpenWeatherWorldApp] = useState(false);
  const [openDiscontCard, setOpenDiscountCard] = useState(false);

  const [openQuestion, setOpenQuestion] = useState(false);
  const [openFeedBack, setOpenFeedBack] = useState(false);
  const [openCalendar , setOpenCalendar] = useState(false);
  const [visibleCalendar, setVisibleCalendar] = useState(false);
  const [openGoogleReview, setOpenGoogleReview] = useState(false);
  const [openJobApplication, setOpenJobApplication] = useState(false);

  const ref = useRef(null);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpenFloatingMenu(false);
        setOpenQuestion(false);
        setOpenFeedBack(false);
        setOpenCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const appMenuRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showAppMenu = appMenuRoutes.some((route) => route === location.pathname);


  const weatherWorldRoutes = [
     "/",
    "/meista",
    "/palvelut",
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showWeatherWorld = weatherWorldRoutes.some((route) => route === location.pathname);

  const feedBackRoutes = [
    "/",
    "/meista",
    "/palvelut",
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];
  const showFeedBack = feedBackRoutes.some((route) => route === location.pathname);

  const calendarRoutes = [
    "/",
    "/meista",
    "/palvelut",
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showCalandary = calendarRoutes.some((route) => route === location.pathname);

  const questionRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showQuestion = questionRoutes.some((route) => route === location.pathname);

  const googleReviewRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showGoogleReview = googleReviewRoutes.some((route) => route === location.pathname);

  const mapRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showMap = mapRoutes.some((route) => route === location.pathname);

  const callRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showCall = callRoutes.some((route) => route === location.pathname);

  const emailRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showEmail = emailRoutes.some((route) => route === location.pathname);

  const jobApplicationRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showJobApplication = jobApplicationRoutes.some((route) => route === location.pathname);

  const priceAppRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showPriceApp = priceAppRoutes.some((route) => route === location.pathname);

  const giftAppRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showGiftApp = giftAppRoutes.some((route) => route === location.pathname);

  const cookieBannerAppRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showCookieBanner = cookieBannerAppRoutes.some((route) => route === location.pathname);


  const openHoursAppRoutes = [
    "/",
    "/meista",
    "/palvelut",  
    "/galleria",
    "/opinion",
    "/tuotet",
    "/tuote/:id",
    "/yhteystiedot"
  ];

  const showOpenHours = openHoursAppRoutes.some((route) => route === location.pathname);

  useEffect(() => {

    const handleVisibleCalendar = () => {
      setVisibleCalendar(window.pageYOffset < 1200);
    }
    handleVisibleCalendar();

    window.addEventListener('scroll', handleVisibleCalendar);

    return () => {
      window.removeEventListener('scroll', handleVisibleCalendar);
    }

  }, []);

  const dispatch = useDispatch();


  useEffect(() => {
    dispatch(checkAdminAuth());
  }, [dispatch]);


  useEffect(() => {
    dispatch(userMiddleware());
  }, [dispatch]);
  

  useEffect(() => {
    const timer = setTimeout(() => {
      setFirstHitLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading || firstHitLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen w-full loadingImg">
        <div className="flex flex-col items-center justify-center md:w-[80%] lg:w-[60%] xl:w-[50%] text-center text-slate-200 gap-4 mb-12 font-semibold">
          <div className="text-2xl flex items-center justify-center gap-1">Tervetuloa <p className="flex flex-col mb-7 mr-1 ml-1 items-center justify-center"> <GiRazor className="razorSidebar" size={30} /> Razor </p>  parturiin!</div>
          <p>Meillä saat ammattitaitoista ja rentoa palvelua juuri sinun tyyliisi. Olipa kyseessä siisti leikkaus, uusi tyyli tai parran huolto, pidämme huolen siitä, että lähdet liikkeestä hyvillä mielin.</p>
          <p>Tervetuloa – nähdään parturissa!</p>
        </div>
        <div className="loader">
          <img
            src={razorLogo}
            alt="header logo"
            className="w-full h-full rounded-full "
          />
        </div>

        <style>{`
          .loader {
            position: relative;
            width: 120px;
            height: 120px;
            border: 4px solid #bfbfbf;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            overflow: hidden;
            animation: softFloat 2.5s ease-in-out infinite;
          }
          @keyframes softFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          /* .loader::before {
            content: "";
            position: absolute;
            inset: 0;
            border: 4px solid #bfbfbf;
            border-top: 4px solid #0080ff;
            border-left: 4px solid #0080ff;
            border-right: 4px solid #0080ff;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            overflow: hidden;
          }
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          } */
        `}</style>
      </div>
    );
  }



  return (
    <>
      <ScrollToTop />
      <Routes>

        {/* USER SIDE */}

          <Route element={<UserLayout />}>
            <Route path='/' element={<Etusivut />}></Route>
            <Route path='/meista' element={<Meistä />}></Route>
            <Route path='/palvelut' element={<PalvelutHinta />}></Route>
            <Route path='/galleria' element={<Galleria />}></Route>
            <Route path='/tuotet' element={<Tuote />}></Route>
            <Route path='/tuote/:id' element={<TuoateSivu />}></Route>
            <Route path='/yhteystiedot' element={<Yhteystiedot />}></Route>

            //! USER FORGOT PASSWORD
            <Route path='/forgot-password' element={<ForgotPassword />}></Route>
            <Route path='/reset-password/:token' element={<ResetPassword />}></Route>
            //! USER VERIFY EMAIL
            <Route path='/verify-email/:token' element={<VerifyEmail />}></Route>
            <Route path='/profile' element={
              <ProtectUserRoute isAuthenticated={userIsAuthenticated} user={user} loading={loading}>
                <ProfileUser />
              </ProtectUserRoute>
            }>
            </Route>
            <Route path='/opinion' element={<OpinionUser />}></Route>
            <Route path='/frequently-question' element={<FrequentlyQuestion />}></Route>
            <Route path='/profile/:id' element={<UserProfile />}></Route>
          </Route>
        
          {/* USER LOGIN REGISTER */}
          <Route element={<AuthLayout />}>
            <Route path='/register' element={<Register />}></Route>
            <Route path='/kirjaudu' element={<Kirjaudu />}></Route>
          </Route>

        {/* END USER SIDE */}


        {/* ADMIN SIDE */}
          <Route element={<AdminLayout />}>
            <Route path='/admin' element={
              <ProtectRoute isAuthenticated={isAuthenticated} admin={admin} loading={loading}>
                <Home />
              </ProtectRoute>
            }>
              <Route index element={<AdminPageText />}></Route>
              <Route path='sidebar' element={<Sidebar />}></Route>
              <Route path='myaccount' element={<MyAccount />}></Route>
              <Route path='allusers' element={<AllUsers />}></Route>
              <Route path='allreviews' element={<AllReviews />}></Route>
              <Route path='addreviews' element={<AddReview />}></Route>
              <Route path='addinformation' element={<AddInformation />}></Route>
              <Route path='imagevideo' element={<ImageVideo />}></Route>
              <Route path='imagevideoDisplay' element={<ImagevideoDisplay />}></Route>
              <Route path='addprice' element={<AddPrice />}></Route>
              <Route path='galleri' element={<AddGalleriImage />}></Route>
              <Route path='displayGalleri' element={<DisplayGalleryImage />}></Route>
              <Route path='addProduct' element={<AddProduct />}></Route>
              <Route path='displayProduct' element={<DisplayProduct />}></Route>
              <Route path='addheaderlogo' element={<AddHeaderLogo />}></Route>
              <Route path='addaboutus' element={<AddAboutUs />}></Route>
              <Route path='titleforPages' element={<TitleForPages />}></Route>
              <Route path='edit-user/:id' element={<EditUser />}></Route>
              <Route path="review/:id" element={<SingleReview />}></Route>
              <Route path="displayFeedback" element={<DisplayFeedBack />}></Route>
              <Route path="displayQuestions" element={<DisplayQuestions />}></Route>
              <Route path="question/:id" element={<GetSingleQuestion />}></Route>
            </Route>

            <Route path='/login' element={<Login />}></Route>
            //! ADMIN FORGOT PASSWORD
            <Route path='/admin-forgot-password' element={<AdminForgotPassword />}></Route>
            <Route path='/admin-reset-password/:token' element={<AdminResetPasssword />}></Route>
            //! ADMIN VERIFY EMAIL
            <Route path='/admin-verify-email/:token' element={<AdminVerifyEmail />}></Route>
          </Route>

        {/* END ADMIN SIDE */}

    
        {/* No Found Page */}
          <Route path='*' element={<NoFoundPage />}></Route>
        
        {/* Unauth Page */}
          <Route path='/unauth-page' element={<UnAuthPage />} />

      </Routes>

      {openFloatingMenu && (
        <div
          ref={ref}
          className="
            fixed left-0 bottom-0 z-50
            w-20 
            h-[90%]
            overflow-y-scroll
            flex flex-col items-center
            gap-5
            py-5
            bg-white border border-slate-200
            rounded-tr-md shadow-2xl
          "
        >

         
        
          {/* feed back */}
            {showFeedBack && (
                <div>
                  <button type='button' onClick={() => setOpenFeedBack(true)} className={` bg-amber-500 rounded-full p-2 w-9 h-9 flex items-center justify-center ${openFeedBack ? 'hidden' : 'block'}`}>
                    <IoChatbubbleEllipsesSharp  size={22} className={`text-white`}/>
                  </button>
                  {openFeedBack && (
                      <FeedBack onClose={() => setOpenFeedBack(false)} setOpenFeedBack={setOpenFeedBack} /> 
                    )  
                  }
                </div>
              )
            }
          {/* end feed back */}
            
          {/* google review  */}
            {showGoogleReview && (
              <div>
                <a className='bg-[#FFF5EE] border border-slate-300 rounded-full w-9 h-9 flex items-center justify-center' href="https://www.google.com/search?sca_esv=453cbd3ddf1993fe&rlz=1C1VDKB_enFI1134FI1134&q=Razor+Parturi+Barber+Shop+Arvostelut&hl=fi-FI&sa=X&ved=2ahUKEwj0mtHzu4-WAxUwKhAIHfyQFvoQkc0JKAB6BAgPEAE&ictx=1&biw=1920&bih=945&dpr=1" target='_blank' >
                  <FcGoogle size={26} />
                </a>
              </div>
              )
            }
          {/* end google review  */}

          {/* question */}
            {showQuestion && (
                <div>
                  <button onClick={() => setOpenQuestion(!openQuestion)} type='button' className={` bg-amber-500 rounded-full text-white  w-9 h-9 flex items-center justify-center ${openFeedBack ? 'hidden' : 'block'}`}>
                    <BsQuestion size={30} />
                  </button>

                  {openQuestion && (
                    <Question onClose={() => setOpenQuestion(false)} />
                    )
                  }
                </div>
              )
            }
            
          {/* end question */}

          {/* price */}
          {showPriceApp && (
              <div>
                <button onClick={() => setOpenPriceApp(!openPriceApp)} className='bg-[#c47e1e] text-white rounded-full p-2 w-9 h-9 flex items-center justify-center'>
                  <GiRazor  size={20} />
                </button>
                {openPriceApp && (
                  <PriceApp onClose={() => setOpenPriceApp(false)} />
                )

                }
              </div>
            )
          }
          {/* end price */}
          

          {/* map */}
            {showMap && (
              <div className='bg-[#e3811e] text-white rounded-full p-2 w-9 h-9 flex items-center justify-center'>
                <a href="https://www.google.com/maps/place/Razor+Parturi+Barber+Shop/@60.2077421,25.1420102,17z/data=!3m1!4b1!4m16!1m9!4m8!1m0!1m6!1m2!1s0x46920f7a6f6b2c71:0x19d593a1f4cdb95b!2sRazor+Parturi+Barber+Shop,+Vuotie+45,+00980+Helsinki!2m2!1d25.1445851!2d60.2077421!3m5!1s0x46920f7a6f6b2c71:0x19d593a1f4cdb95b!8m2!3d60.2077421!4d25.1445851!16s%2Fg%2F11vy_c9z9d?hl=fi&entry=ttu&g_ep=EgoyMDI2MDgxMS4wIKXMDSoASAFQAw%3D%3D" target='_blank'>
                  <FaMapPin size={20} />
                </a>
              </div>
            )

            }

          {/* end map */}
            
          {/* call */}
            {showCall && (
              <div className='bg-red-500 text-white rounded-full p-2 w-9 h-9 flex items-center justify-center'>
                <a href="tel:+358505011350" target='_blank' rel='noopener noreferrer'>
                  <FaPhone size={18} />
                </a>
              </div>
            )}
          {/* end call */}

          {/* job application */}
          {showJobApplication && (
            <div>
              <button onClick={() => setOpenJobApplication(!openJobApplication)} className='bg-amber-500 rounded-full p-2 w-9 h-9 flex items-center justify-center'>
                <FaBriefcase size={18} className='text-white' />
              </button>
              {openJobApplication && (
                <JobApplication  close={() => setOpenJobApplication(false)} />
              )}
            </div>
          )

          }

          {/* end job application */}

          {/* gift */}
          {showGiftApp && (
            <div>
              <button onClick={() => setOpenGiftApp(!openGiftApp)} className='bg-[#db6565] rounded-full p-2 w-9 h-9 flex items-center justify-center'>
                <FaGift size={18} className='text-white' />
              </button>
              {openGiftApp && (
                <GiftApp close={() => setOpenGiftApp(false)} />
              )}
            </div>
            
          )

          }
          {/* end gift */}


          

          {/* email */}
          {showEmail && (
              <div className='bg-sky-500 text-white rounded-full p-2 cursor-pointer w-9 h-9 flex items-center justify-center'>
                <a
                  href="mailto:razorparturi@gmail.com"
                  className="bg-sky-500 text-white rounded-full p-2 w-9 h-9 flex items-center justify-center"
                >
                  <FaEnvelope size={18} />
                </a>
              </div>
            ) 

          }

          {/* end email */}

           {/* calandery */}
          {showCalandary && /* && !openFeedBack && visibleCalendar && */ (
              <div>
                <button onClick={() => setOpenCalendar(!openCalendar)} className='bg-amber-500 rounded-full w-9 h-9 flex items-center justify-center'>
                  <img src="https://play-lh.googleusercontent.com/ttdkcjLXS5B8CLYYfCkrmMcjPk1jJjJZEIcd3S5eP9pLO48Yy3RnRnQgHy0n2WroqYA" alt="calandery" className="w-5 h-5" />
                </button>

                {openCalendar &&  (
                  <Calendar onClose={() => setOpenCalendar(false)} />
                )

                }
              </div>
            )
          }
        {/* end calandery */}

        {/* open hours */}
        {showOpenHours && (
          <div>
            <button onClick={() => setOpenHours(!openHours)} className='bg-amber-500 rounded-full w-9 h-9 flex items-center justify-center'>
              <IoTimeSharp size={24} className='text-white' />
            </button>
            {openHours && (
                <Hours onClose={() => setOpenHours(false)} />
              )
            }
          </div>
        )

        }
        {/* end open hours */}
        {/* weather world */}

        {showWeatherWorld &&  (
          <div>
            <button onClick={() => setOpenWeatherWorldApp(true)} className={`w-9 h-9 flex items-center justify-center border-2 border-blue-700  text-white text-sm rounded-full cursor-pointer gap-2.5 bg-[#3e82ffc9] `}>
              <TiWeatherDownpour size={24} />
            </button>
            {openWeatherWorldApp && (
              <WeatherWorld onClose={() => setOpenWeatherWorldApp(false)} />
            )

            }
          </div>
        )}
      {/* end weather world */}

        {/* cookie banner */}
        {showCookieBanner && (
          <div>
            <button
              onClick={() => setOpenCookieBanner(prev => !prev)}
              className="bg-[#fb1717] rounded-full w-9 h-9 flex items-center justify-center"
            >
              <MdCookie size={22} className="text-white" />
            </button>

            {openCookieBanner && (
              <CookieBanner
                onClose={() => setOpenCookieBanner(false)}
              />
            )}
          </div>
        )}
        {/* end cookie banner */}

          

        </div>
      )}
      
      

      {/* App icon */}
        {showAppMenu && (
          <button onClick={() => setOpenFloatingMenu(!openFloatingMenu)} className={`fixed bottom-5 left-5 border-2 border-amber-700 w-10 h-10 flex items-center justify-center bg-amber-500 text-white text-sm rounded-full cursor-pointer gap-2.5`}>
            <TbAppsFilled size={26} />
          </button>

        )}
      {/* End App icon */} 

      {/* discount card */}
          <div>
              <button onClick={() => setOpenDiscountCard(!openDiscontCard)} className='fixed bottom-5 right-5 rounded-full w-11 h-11 flex items-center justify-center'>
                <img src="https://img.magnific.com/free-psd/red-gold-50-percent-off-new-year-discount-sticker_530521-2271.jpg?semt=ais_hybrid&w=740&q=80" alt="discount card" className="w-full h-full rounded-full" />
              </button>
              {openDiscontCard && (
                <DiscountCard close={() => setOpenDiscountCard(false)} />
              )}
            </div>

          {/* end discount card */}

    </>
  )
}

export default App