import { BASE_URL } from "@/lib/constants";
export async function GET(){return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+BASE_URL+'</loc></url></urlset>',{headers:{"Content-Type":"application/xml","Cache-Control":"s-maxage=3600"}});}
