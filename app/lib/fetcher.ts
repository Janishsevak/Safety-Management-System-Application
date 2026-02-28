export const fecther = async (url: string, data?:string) => {
    return fetch(url, {
        method: 'POST' ,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(res => {
        if (!res.ok) {
          throw new Error('Error fetching data')
      }
        return res.json()});
}