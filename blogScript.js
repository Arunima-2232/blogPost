let posts=document.getElementById("posts");
let search=document.getElementById("search");
let blogInput=document.getElementById("writeBlog");
let blogTitle=document.getElementById("title");

let blogId;
let titleToBeSearched=""
let selectedBlog;

let blogs =[
    {
        id:1,
        "title":"title1",
        "content":"content1"
    },
    {
        id:2,
        "title":"name",
        "content":"address"
    }
]

let tempBlogs=[]

displayAll(blogs)

posts.addEventListener('click', selectPost)
search.addEventListener('keydown',searchPost)
search.addEventListener('focus',()=>{
    tempBlogs=blogs
})
search.addEventListener('focusout',()=>{
    tempBlogs=[]
    titleToBeSearched=""
})

function searchPost(event)
{
    titleToBeSearched+=event.key
    tempBlogs=tempBlogs.filter((blog)=>blog.title.includes(titleToBeSearched))
    displayAll(tempBlogs)
}
function selectPost(event)
{
    blogId=event.target.id
    selectedBlog=blogs.find((element)=>element.id==blogId)
    blogInput.value=selectedBlog.content;
    blogTitle.value=selectedBlog.title;
}

function addPost()
{
    if(blogInput&&blogTitle)
    {
        id=new Date().getTime();
        blogs.push({"id":id,"title":blogTitle.value,"content":blogInput.value})
        displayAll(blogs)
    }
    blogInput.value=""
    blogTitle.value=""
}

function updatePost()
{
    if(blogId)
    {
        blogs=blogs.filter((blog)=>blog!=selectedBlog)
        selectedBlog={"id":blogId,"title":blogTitle.value,"content":blogInput.value}
        blogs.push(selectedBlog)
        displayAll(blogs)
        blogId=0;
        blogInput.value="";
        blogTitle.value="";
    }
}

function deletePost()
{
    if(blogId)
    {
        blogs=blogs.filter((blog)=>blog.id!=blogId)
        blogId=0;
        displayAll(blogs)
        blogInput.value="";
        blogTitle.value="";
    }
}

function displayAll(displayBlogs)
{
    posts.replaceChildren();
    displayBlogs.forEach(element => {
        let post=document.createElement("p")
        post.innerHTML="<center><b>"+element.title+"</center></b>"+element.content;
        post.setAttribute("id",element.id)
        posts.appendChild(post);
    });
}