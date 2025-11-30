import axios from "axios";

const fetchStrapi = async (collection) => {
  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/${collection}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching data from Strapi:", error);
    throw error;
  }
};

export default fetchStrapi;
