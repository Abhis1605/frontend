import { Toaster } from "react-hot-toast"
import UrlForm from "./components/UrlForm"
import UrlList from "./components/UrlList"
import { useState } from "react";

const App = () => {

   const [refresh, setRefresh] = useState(false);

  const refreshUrls = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      
      <Toaster position="top-right" />

      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-6 text-center">
          URL Shortener
        </h1>

        <div>
          <UrlForm refreshUrls={refreshUrls} />
          <UrlList refresh={refresh} />
        </div>
      </div>

    </div>
  )
}

export default App