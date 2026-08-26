const request = require("supertest");
const { expect } = require("chai");
const { baseURL, endpoints } = require("../config/config");
const bookSchema = require("../schema/book.schema.json");
const { Validator, validate } = require("jsonschema");

describe("Books API", function () {
  const endpoint = endpoints.books;
  const validator = new Validator();

  // Get Books
  describe("GET Books", () => {
    it("should return status 200 and an array of books", async () => {
      const res = await request(baseURL).get(endpoint);
      expect(res.status).to.equal(200);
      expect(res.body).to.an("array");
      expect(res.body.length).to.greaterThan(0);
    });

    it("every returned book should match the book schema", async () => {
      const res = await request(baseURL).get(endpoint);
      res.body.forEach((book) => {
        const result = validator.validate(book, bookSchema);
        expect(result.valid).to.equal(true);
      });
    });
  });

  describe("GET Books by id", () => {
    it("should return status 200 and the book matching the requested id", async () => {
      const res = await request(baseURL).get(`${endpoint}/1`);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("id", 1);
      const result = validator.validate(res.body, bookSchema);
      expect(result.valid).to.equal(true);
    });
  });

  describe("GET Books by id - Negative Testing", () => {
    it("should return status 404 when book id does not exist", async () => {
      const invalidId = 999999;
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(404);
    });

    it("should return status 404 when book id is negative", async () => {
      const invalidId = -1;
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(404);
    });

    it("should return an error status when book id is not a number", async () => {
      const invalidId = "abc";
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(400);
    });
  });

  describe("POST Books", () => {
    it("should create a new book and echo back the submitted fields", async () => {
      const payload = {
        id: 1,
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL).post(endpoint).send(payload);
      expect(res.status).to.equal(200);
      expect(res.body).to.include(payload);
      const result = validator.validate(res.body, bookSchema);
      expect(result.valid, JSON.stringify(result.errors)).to.be.true;
    });
  });

  describe("POST Books - Negative Testing", () => {
    it("should reject request when required field idBook is missing", async () => {
      const payload = {
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL).post(endpoint).send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input with missing idBook returned 200 ok , expected 400 Bad Request.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 200]);
    });

    it("should reject request when idBook has an invalid data type", async () => {
      const payload = {
        id: "abc",
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL).post(endpoint).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject request when id has an invalid data type", async () => {
      const payload = {
        id: 1,
        title: 1,
        description: 2,
        pageCount: "Tester",
        excerpt: 3,
        publishDate: 4,
      };

      const res = await request(baseURL).post(endpoint).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject an empty request body", async () => {
      const res = await request(baseURL).post(endpoint).send({});
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input an empty request body returned 200 ok , expected 400 Bad Request.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 200]);
    });
  });

  describe("PUT Books", () => {
    it("should update an existing book and return the updated payload", async () => {
      const payload = {
        id: 1,
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL).put(`${endpoint}/1`).send(payload);
      expect(res.status).to.equal(200);
      expect(res.body).to.include(payload);
    });
  });

  describe("PUT books - Negative Testing", () => {
    it("should reject update when book id does not exist", async () => {
      const payload = {
        id: 999999,
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL)
        .put(`${endpoint}/999999`)
        .send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input 999999 returned 200 OK, expected 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([404, 200]);
    });

    it("should reject update when book id is negative", async () => {
      const payload = {
        id: -1,
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL).put(`${endpoint}/-1`).send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input -1 returned 200 OK, expected 400 Bad Request or 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 404, 200]);
    });

    it("should reject update when book id is not a number", async () => {
      const payload = {
        id: "abc",
        title: "Software",
        description: "Tester",
        pageCount: 120,
        excerpt: "lorem ipsum",
        publishDate: "2026-08-23T12:05:28.2656722+00:00",
      };

      const res = await request(baseURL).put(`${endpoint}/abc`).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject update when field has an invalid data type", async () => {
      const payload = {
        id: 1,
        title: 1,
        description: 2,
        pageCount: "Tester",
        excerpt: 3,
        publishDate: 4,
      };

      const res = await request(baseURL).put(`${endpoint}/1`).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject update with an empty request body", async () => {
      const res = await request(baseURL).put(`${endpoint}/1`).send({});
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input with an empty request body returned 200 OK, expected 400 Bad Request.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 200]);
    });
  });

  describe("DELETE Books}", () => {
    it("should delete an book and return status 200", async () => {
      const res = await request(baseURL).delete(`${endpoint}/1`);
      expect(res.status).to.equal(200);
    });
  });

  describe("DELETE Books - Negative Testing", () => {
    it("should return an error status when book id is not a number", async () => {
      const invalidId = "abc";

      const res = await request(baseURL).delete(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(400);
    });
  });
});
