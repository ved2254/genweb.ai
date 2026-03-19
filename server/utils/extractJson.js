const extractJson = (raw) => {
    if(!raw) return null

    try{
        const cleaned = raw
        .replace(/```json/gi,"")
        .replace(/```/g,"")
        .trim()

        const firstBrace = cleaned.indexOf("{")
        const lastBrace = cleaned.lastIndexOf("}")

        if(firstBrace === -1 || lastBrace === -1) return null

        const jsonString = cleaned.slice(firstBrace, lastBrace + 1)

        return JSON.parse(jsonString)
    }catch(err){
        return null
    }
}

export default extractJson