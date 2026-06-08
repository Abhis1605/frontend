import toast from "react-hot-toast";

function UrlItem({ url }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(url.shortUrl);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="border p-3 rounded flex flex-col sm:flex-row sm:justify-between gap-2">
      
      <div className="flex-1">
        <p className="text-sm break-all">
          <b>Original:</b> {url.originalUrl}
        </p>

        <p className="text-sm">
          <b>Short:</b>{" "}
          <a
            href={url.shortUrl}
            target="_blank"
            className="text-blue-500 underline"
          >
            {url.shortUrl}
          </a>
        </p>

        <p className="text-sm">
          <b>Clicks:</b> {url.clicks}
        </p>
      </div>

      <button
        onClick={handleCopy}
        className="bg-gray-200 px-3 py-1 rounded self-start sm:self-center"
      >
        Copy
      </button>

    </div>
  );
}

export default UrlItem;