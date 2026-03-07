import fs from 'fs';
import matter from 'gray-matter';

const getMarkDownContent = (folder: string, slug: string) => {
  const file = `${folder}${slug}.md`;
  try {
    const content = fs.readFileSync(file, 'utf8');
    const matterResult = matter(content);
    return matterResult;
  } catch (error) {
    // Return empty matter result if file is not found instead of crashing
    return matter('');
  }
};

export default getMarkDownContent;
