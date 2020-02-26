import mem from 'mem'

const getUserData = mem(function (arg){
    let u = localStorage.getItem('userData')
    if(u){
        return JSON.parse(u)[arg]
    }else{
        u = sessionStorage.getItem('userData')
        if(u){
            return JSON.parse(u)[arg]
        }
        else{
            return null
        }
    }
})

function setUserData(obj, persistence){
    mem.clear(getUserData)
    console.log(JSON.stringify(obj))
    if(persistence)
        localStorage.setItem('userData', JSON.stringify(obj))
    else
        sessionStorage.setItem('userData', JSON.stringify(obj))
}

function clearUserData(){
    localStorage.removeItem('userData')
    sessionStorage.removeItem('userData')
    mem.clear(getUserData)
}

export {getUserData, setUserData, clearUserData}