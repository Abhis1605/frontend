import { Toaster } from "react-hot-toast"
import UrlForm from "./components/UrlForm"

const App = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      
      <Toaster position="top-right" />

      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-6 text-center">
          URL Shortener
        </h1>

        <UrlForm />
      </div>

    </div>
  )
}

export default App