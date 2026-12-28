
/**
 * PROMISE is an OBJECT in JavaScript. 
 * Using a promise we can handle Asynchronous Opertaions.
 * Example : API Calls, File Loading, Time Delay actions.
 * 
 * It has 3 states: 
 * 1. Resolve - Success
 * 2. Reject - Failure
 * 3. Pending - Default
 * 
 */


let prom1 = new Promise( (resolve, reject) => {

    let payment = false

    if(payment){
        resolve()
    }else{
        reject()
    }

})

// console.log(prom1)

prom1.then(()=> console.log("Thank you successfully received"))
.catch(()=> console.log('Sorry I did not recieved'))
.finally(()=> console.log("This is Finally..."))




let prom2 = new Promise( (resolve, reject) => {

    let payment = true

    if(payment){
        resolve(1200)
    }else{
        reject(new Error('Due to Network issue..'))
    }

})

prom2.then((res)=> console.log(`I got ${res} amount`))    //Template Literals
.catch((rej)=> console.log(rej))
 




/**
 * ASYNC - It will make a function return a Promise.
 * AWAIT - It will pause the execution until a Promise is Resolve or Reject.
 */


async function fetchData () {
    return new Promise((resolve, reject) => {
        setTimeout( () => {
            // resolve('This is Async!')  ,
            reject(new Error('This may take 2-3 businessdays'))
        }, 3000)
    })
}

// console.log(fetchData())




async function display(){
    console.log('Hi')

    try {
        let data = await fetchData()
        console.log(data)
        
    } catch (err) {
        console.log(err)
    }

    console.log('Bye~')
}

display()




//PROMISE ALL
Promise.all([
    Promise.resolve('Start') ,
     Promise.reject('Middle') ,
      Promise.resolve('End')
]).then((res)=> console.log(res)).catch((rej) => console.log(rej))


//PROMISE ALL SETTLED
Promise.allSettled([
    Promise.resolve('Morning') ,
     Promise.reject('Afternoon') ,
      Promise.resolve('Evening')
]).then((res)=> console.log(res)).catch((rej) => console.log(rej))


//PROMISE RACE
 Promise.race([
     new Promise((resolve) => setTimeout( resolve, 1000, "First")),
      new Promise((resolve) => setTimeout( resolve, 1500, "Second")),
       new Promise((resolve) => setTimeout( resolve, 2000, "Third")),
]).then((res)=> console.log(res)).catch((rej) => console.log(rej))


