import fs from "fs";
import path from "path";
import matter from "gray-matter";

const POSTS_PATH = path.join(
  process.cwd(),
  "src/content/blog"
);

export async function getAllPosts() {
  const files = fs.readdirSync(POSTS_PATH);

  return files.map((file) => {
    const source = fs.readFileSync(
      path.join(POSTS_PATH, file),
      "utf8"
    );

    const { data } = matter(source);

    return {
      ...data,
    };
  });
}