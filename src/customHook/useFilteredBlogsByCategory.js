import games from "@/data/gameData"; 

const useFilteredBlogsByCategory = (category) => {
    if (!category || category.toLowerCase() === "all") return { filteredBlogs: games };

    const filteredBlogs = games.filter(blog => {
        if (Array.isArray(blog.type)) {
            return blog.type.some(t => t.toLowerCase() === category.toLowerCase());
        } else if (typeof blog.type === "string") {
            return blog.type.toLowerCase() === category.toLowerCase();
        }
        return false;
    });

    return { filteredBlogs };
};

export default useFilteredBlogsByCategory;
