import { useState } from "react";
import { shortenUrl } from "../services/api";
import toast from "react-hot-toast";

function UrlForm({ refreshUrls }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url) {
      return toast.error("Please enter a URL");
    }

    setLoading(true);
    setShortUrl("");

    try {
      const data = await shortenUrl(url);

      setShortUrl(data.shortUrl);
      setUrl("");

      toast.success("Short URL created 🎉");
      refreshUrls()

    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    toast.success("Copied to clipboard ");
  };

  return (
    <div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-2"
      >
        <input
          type="text"
          placeholder="Enter URL (https://...)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="border p-2 rounded flex-1"
        />

        <button
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {loading ? "Creating..." : "Shorten"}
        </button>
      </form>

      {/* RESULT */}
      {shortUrl && (
        <div className="mt-4 flex items-center gap-2 flex-wrap">
          <a
            href={shortUrl}
            target="_blank"
            className="text-blue-600 underline break-all"
          >
            {shortUrl}
          </a>

          <button
            onClick={handleCopy}
            className="bg-gray-200 px-3 py-1 rounded"
          >
            Copy
          </button>
        </div>
      )}

    </div>
  );
}

export default UrlForm;