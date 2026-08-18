let api=async(cb)=>{
    let data=await fetch('https://jsonplaceholder.typicode.com/posts')
    let returneddata=await data.json()
cb(returneddata)
}
api((returneddata)=>{console.log(returneddata)})

let url = window.location.search
const paramsurl = new URLSearchParams(url)
const postId = paramsurl.get('id');

console.log('Full URL:', window.location.href) 
console.log('Search part:', url)               
console.log('Post ID:', postId)            
