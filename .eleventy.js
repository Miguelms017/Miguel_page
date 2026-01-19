module.exports = function(eleventyConfig){
    //copy
    //eleventyConfig.addPasstroughCopy("dirs to copy");

    //dir
    return{
        dir:{
            input:"src",
            output:"public",
        },
    };
};