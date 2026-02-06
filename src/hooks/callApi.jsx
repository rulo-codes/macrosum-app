export async function callApi(para){
    const res = await fetch(`https://calories-tracker-backend-0itg.onrender.com/${para}`);
    if(!res.ok) throw new Error("Server Failed to fetch Data");
    return res;
}