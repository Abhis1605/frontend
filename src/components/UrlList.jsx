import { useEffect, useState } from "react";
import { getAllUrls } from "../services/api";
import UrlItem from "./UrlItem";

function UrlList({ refresh }) {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUrls = async () => {
    try {
      setLoading(true);
      const data = await getAllUrls();
      setUrls(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, [refresh]); 

  if (loading) {
    return <p className="mt-4 text-center">Loading URLs...</p>;
  }

  return (
    <div className="mt-6 w-full">
      <h2 className="text-xl font-semibold mb-3">All Links</h2>

      {urls.length === 0 ? (
        <p>No URLs yet</p>
      ) : (
        <div className="flex flex-col gap-3">
          {urls.map((url, index) => (
            <UrlItem key={index} url={url} />
          ))}
        </div>
      )}
    </div>
  );
}

export default UrlList;