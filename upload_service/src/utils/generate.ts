export function generate(){
    // 5 char id generate
    const id = Math.random().toString(16).slice(10);
    return id;

}