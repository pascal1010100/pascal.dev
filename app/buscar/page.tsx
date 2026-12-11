import { getAllBlogPosts, getAllStrategies } from "@/lib/mdx";
import SearchPage from "./SearchPage";

export default function Search() {
  return <SearchPage estrategias={getAllStrategies()} blogPosts={getAllBlogPosts()} />;
}
