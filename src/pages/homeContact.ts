const contactNumber = "5543991065129";
export const wa = (text: string) => "https://wa.me/" + contactNumber + "?text=" + encodeURIComponent(text);
export const generalContact = wa("Olá! Conheci a Brandify pelo site e gostaria de conversar sobre um projeto.");
