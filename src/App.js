import './index.css';

function App() {
  return (
    <div className="bg-white font-open">
      <header className="flex justify-between">
        <div class="flex p-5 text-center justify-start">
        <div class="flex space-x-3">
          <a href="#" class="text-gray-900 hover:underline">About</a>
          <a href="#" class="text-gray-900 hover:underline">Store</a>
        </div>
        </div>
        <div class="flex p-4 text-center justify-start">
        <div class="flex space-x-3">
          <a href="#" class="text-gray-900 hover:underline">Gmail</a>
          <a href="#" class="text-gray-900 hover:underline">Images</a>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M200-120q-51 0-72.5-45.5T138-250l222-270v-240h-40q-17 0-28.5-11.5T280-800q0-17 11.5-28.5T320-840h320q17 0 28.5 11.5T680-800q0 17-11.5 28.5T640-760h-40v240l222 270q32 39 10.5 84.5T760-120H200Zm80-120h400L544-400H416L280-240Zm-80 40h560L520-492v-268h-80v268L200-200Zm280-280Z"/></svg>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M183.5-183.5Q160-207 160-240t23.5-56.5Q207-320 240-320t56.5 23.5Q320-273 320-240t-23.5 56.5Q273-160 240-160t-56.5-23.5Zm240 0Q400-207 400-240t23.5-56.5Q447-320 480-320t56.5 23.5Q560-273 560-240t-23.5 56.5Q513-160 480-160t-56.5-23.5Zm240 0Q640-207 640-240t23.5-56.5Q687-320 720-320t56.5 23.5Q800-273 800-240t-23.5 56.5Q753-160 720-160t-56.5-23.5Zm-480-240Q160-447 160-480t23.5-56.5Q207-560 240-560t56.5 23.5Q320-513 320-480t-23.5 56.5Q273-400 240-400t-56.5-23.5Zm240 0Q400-447 400-480t23.5-56.5Q447-560 480-560t56.5 23.5Q560-513 560-480t-23.5 56.5Q513-400 480-400t-56.5-23.5Zm240 0Q640-447 640-480t23.5-56.5Q687-560 720-560t56.5 23.5Q800-513 800-480t-23.5 56.5Q753-400 720-400t-56.5-23.5Zm-480-240Q160-687 160-720t23.5-56.5Q207-800 240-800t56.5 23.5Q320-753 320-720t-23.5 56.5Q273-640 240-640t-56.5-23.5Zm240 0Q400-687 400-720t23.5-56.5Q447-800 480-800t56.5 23.5Q560-753 560-720t-23.5 56.5Q513-640 480-640t-56.5-23.5Zm240 0Q640-687 640-720t23.5-56.5Q687-800 720-800t56.5 23.5Q800-753 800-720t-23.5 56.5Q753-640 720-640t-56.5-23.5Z"/></svg>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm146.5-204.5Q340-521 340-580t40.5-99.5Q421-720 480-720t99.5 40.5Q620-639 620-580t-40.5 99.5Q539-440 480-440t-99.5-40.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm100-95.5q47-15.5 86-44.5-39-29-86-44.5T480-280q-53 0-100 15.5T294-220q39 29 86 44.5T480-160q53 0 100-15.5ZM523-537q17-17 17-43t-17-43q-17-17-43-17t-43 17q-17 17-17 43t17 43q17 17 43 17t43-17Zm-43-43Zm0 360Z"/></svg>
        </div>
        </div>
      </header>
      <main class="flex items-center justify-center flex-col">
        <img class="h-24 mb-8"  src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"></img>
        <div class="w-full max-w-[38rem]">
          <div class="relative">
            <input type=" text" class="w-full border bg-gray-100 rounded-full px-3 py-3" placeholder=''></input>
            <svg class="left-3 top-3 absolute" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
            <svg class="right-12 top-3 absolute" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M395-435q-35-35-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35q-50 0-85-35Zm85-205Zm-40 520v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Zm68.5-371.5Q520-503 520-520v-240q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760v240q0 17 11.5 28.5T480-480q17 0 28.5-11.5Z"/></svg>
            <svg class="right-3 top-3 absolute" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#434343"><path d="M200-120q-33 0-56.5-23.5T120-200v-160h80v160h160v80H200Zm400 0v-80h160v-160h80v160q0 33-23.5 56.5T760-120H600ZM120-600v-160q0-33 23.5-56.5T200-840h160v80H200v160h-80Zm640 0v-160H600v-80h160q33 0 56.5 23.5T840-760v160h-80ZM338.5-338.5Q280-397 280-480t58.5-141.5Q397-680 480-680t141.5 58.5Q680-563 680-480t-58.5 141.5Q563-280 480-280t-141.5-58.5ZM565-395q35-35 35-85t-35-85q-35-35-85-35t-85 35q-35 35-35 85t35 85q35 35 85 35t85-35Zm-85-85Z"/></svg>        
          </div>
        </div>
        <div class="flex justify-center space-x-4 mt-5">
          <button class="bg-gray-50 hover:bg-gray-200 text-gray-700 rounded py-2 px-4">Google Search</button>
          <button class="bg-gray-50 hover:bg-gray-200 text-gray-700 rounded py-2 px-4">I'm Feeling Lucky</button>
        </div>
        <div class="flex justify-between text-[13px]">
        <div class="flex p-4 text-center justify-start">
        <div class="flex space-x-3">
          <span>Google Offered in</span>
          <a href="#" class="text-blue-800 hover:underline">हिन्दी</a>
          <a href="#" class="text-blue-800 hover:underline">বাংলা</a>
          <a href="#" class="text-blue-800 hover:underline">తెలుగు</a>
          <a href="#" class="text-blue-800 hover:underline">मराठी</a>
          <a href="#" class="text-blue-800 hover:underline">தமிழ்</a>
          <a href="#" class="text-blue-800 hover:underline">ગુજરાતી</a>
          <a href="#" class="text-blue-800 hover:underline">ಕನ್ನಡ</a>
          <a href="#" class="text-blue-800 hover:underline">മലയാളം</a>
          <a href="#" class="text-blue-800 hover:underline">ਪੰਜਾਬੀ</a>
          
        </div>
        </div>
        </div>
      </main>
      <footer class="bg-gray-100 absolute bottom-0 w-full  text-gray-700 px-5">
        <div>
          <div>India</div>
          <div class="border-b border-gray-300 py-2"></div>
            <div class="flex justify-between py-2">
            <ul class="flex space-x-4">
              <li><a href=''>Advertising</a></li>
              <li><a href=''>Businesses</a></li>
              <li><a href=''>How search Works</a></li>
            </ul>
            <ul class="flex space-x-4">
              <li><a href=''>privacy</a></li>
              <li><a href=''>Terms</a></li>
              <li><a href=''>Setting</a></li>
            </ul>
          </div>
        </div>
      </footer>
      </div>
  );
}

export default App;
