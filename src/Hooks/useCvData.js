

function useCvData() {
 return JSON.parse(localStorage.getItem('info')) || {}
}

export default useCvData
