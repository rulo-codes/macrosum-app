import { useEffect, useState } from 'react'
import Dashboard from './components/dashboard'
import FoodList from './components/foodlist'
import MealList from './components/meallist'
import OnBoarding from './components/onboarding'


import './App.css'


function App() {
  const [serverReady, setServerReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState({
      type: null,
      message: ""
  });

  const [formData, setFormData] = useState(() => {
  
      const saved = sessionStorage.getItem("user_data");
  
      return saved ? JSON.parse(saved) :
      {
        age: "",
        gender: "male",
        weight: "",
        height: "",
        activity: "1.2",
      }
  });

  const [showSearchList, setShowSearchList] = useState(true);
  const [userData, setUserData] = useState(null);
  const [showPref, setShowPref] = useState(false);
  const [foodList, setFoodList] = useState(() => {
  const saved = sessionStorage.getItem("nutritions");
  return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    checkServer();
  }, [])

  useEffect(() => {
    if(!error.message) return;
    const errorDiv = document.querySelector(".error");

    
    errorDiv.classList.add('error-show')
    const timer = setTimeout(() => {
      errorDiv.classList.remove('error-show');
    }, 2000);

    return () => clearTimeout(timer);

  }, [error.message])

  useEffect(() => {

     sessionStorage.setItem("nutritions", JSON.stringify(foodList));
  }, [foodList]);

  const checkServer = async () => {
    try{
        const res = await fetch(`https://calories-tracker-backend-0itg.onrender.com/health`);
        if(!res.ok) throw new Error("Server not ready");
        setServerReady(true);
    } catch(err) {
        setError({type: "success", message: "Running Server..."});
    } finally {
        setLoading(false);
    }
  };

  if(loading) return (
    <div className='w-hull h-full flex flex-col justify-center items-center text-[#0E6642] select-none p-20'>
      <h1 className='text-center font-bold text-[2rem] mb-10'>WELCOME TO MACROSUM</h1>
      <p className='text-[1.4rem]'>APP IS WARMING UP...</p>
    </div>
  );

  return (
    <div className='w-full lg:w-[80%] xl:w-[970px] max-w-[1128px] min-h-[120vh] h-fit flex flex-col justify-start items-center px-5 lg:px-15 pt-10'>
      <Dashboard foodList={foodList} showSearchList={showSearchList} setShowSearchList={setShowSearchList} setShowPref={setShowPref} userData={userData} formData={formData}></Dashboard>
      <div className='header w-full flex flex-col lg:flex-row gap-5 justify-start items-start xl:items-end text-[#0E6642] rounded-2xl border border-[#fcfcfc] bg-[#e6e6e6] shadow-lg p-5 lg:p-10 mb-10'>
        <h1 className=''>MACROSUM</h1>
        <span className=' text-[1.4rem] p-2'>Your daily calories and macros, simplified!</span>
      </div>
      <OnBoarding formData={formData} setFormData={setFormData} setUserData={setUserData} showPref={showPref} setShowPref={setShowPref}></OnBoarding>

        {loading ? (
            <p className='app-message'>App is warming up</p>
          ) : showPref ? (
            <p className='app-message'>Enter you details first....</p>
          ) : showSearchList ? (
            <FoodList
              foodList={foodList}
              setFoodList={setFoodList}
              setError={setError}
            />
          ) :  (
            <MealList foodList={foodList} setFoodList={setFoodList} setShowSearchList={setShowSearchList} setError={setError}/>
          )
        }
        <div className='w-full h-30 footer text-[1.4rem] text-[#737373] p-5 lg:px-5 mt-auto'>
          <h3>MACROSUM BY <a href="https://rulodev.vercel.app/" className='text-[#575757] underline' target='_blank'>RULODOTDEV</a></h3>
          <p>@2025</p>
        </div>
        <div className={`error h-fit w-fit text-[1.2rem] p-5 rounded-3xl ${error.type === "success" ? "bg-green-400" : "bg-red-400"}`} >{error.message}</div>
    </div>
  )
}

export default App
