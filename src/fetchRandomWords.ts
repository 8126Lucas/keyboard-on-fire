export async function fetchRandomWords() {
    const response = await fetch("https://random-word-api.herokuapp.com/word?number=5", {
        method: "GET",
    });
    if(!response.ok) {
        console.log(response.statusText);
        return [];
    }
    const data = await response.json();
    return data as string[];
}