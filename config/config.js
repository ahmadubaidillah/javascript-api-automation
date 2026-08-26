module.exports = {
  baseURL: "https://fakerestapi.azurewebsites.net",
  endpoints: {
    books: "/api/v1/Books",
    authors: "/api/v1/Authors",
    authorsByBook: (idBook) => `/api/v1/Authors/authors/books/${idBook}`,
    coverPhotos: "/api/v1/CoverPhotos",
    coverPhotosByBook: (idBook) => `/api/v1/CoverPhotos/books/covers/${idBook}`,
  },
};
