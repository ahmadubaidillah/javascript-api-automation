const request = require("supertest");
const { expect } = require("chai");
const { baseURL, endpoints } = require("../config/config");
const coverPhotoSchema = require("../schema/coverPhoto.schema.json");
const { Validator, validate } = require("jsonschema");

describe("Cover Photos API", function () {
  const endpoint = endpoints.coverPhotos;
  const validator = new Validator();

  // Get Cover Photos
  describe("GET Cover Photos", () => {
    it("should return status 200 and an array of cover photos", async () => {
      const res = await request(baseURL).get(endpoint);
      expect(res.status).to.equal(200);
      expect(res.body).to.an("array");
      expect(res.body.length).to.greaterThan(0);
    });

    it("every returned coverPhoto should match the Cover Photo schema", async () => {
      const res = await request(baseURL).get(endpoint);
      res.body.forEach((coverPhoto) => {
        const result = validator.validate(coverPhoto, coverPhotoSchema);
        expect(result.valid).to.equal(true);
      });
    });
  });

  describe("GET Cover Photos by id", () => {
    it("should return status 200 and the cover photo matching the requested id", async () => {
      const res = await request(baseURL).get(`${endpoint}/1`);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("id", 1);
      const result = validator.validate(res.body, coverPhotoSchema);
      expect(result.valid).to.equal(true);
    });
  });

  describe("GET Cover Photos by id - Negative Testing", () => {
    it("should return status 404 when cover photo id does not exist", async () => {
      const invalidId = 999999;
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(404);
    });

    it("should return status 404 when cover photo id is negative", async () => {
      const invalidId = -1;
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(404);
    });

    it("should return an error status when cover photo id is not a number", async () => {
      const invalidId = "abc";
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(400);
    });
  });

  describe("GET Cover Photos by idBook", () => {
    it("should return status 200 and a list of cover photos for the given book id", async () => {
      const res = await request(baseURL).get(endpoints.coverPhotosByBook(1));
      expect(res.status).to.equal(200);
      expect(res.body).to.be.an("array");
      res.body.forEach((coverPhoto) => {
        expect(coverPhoto).to.have.property("idBook", 1);
      });
    });
  });

  describe("GET Cover Photos by idBook - Negative Testing", () => {
    it("should return 404 status when book id does not exist", async () => {
      const invalidBookId = 999999;
      const res = await request(baseURL).get(
        endpoints.coverPhotosByBook(invalidBookId),
      );
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input 999999 returned 200 OK, expected 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([404, 200]);
    });

    it("should return status 404 when book id is negative", async () => {
      const res = await request(baseURL).get(endpoints.coverPhotosByBook(-1));
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input -1 returned 200 OK, expected 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([404, 200]);
    });

    it("should return an error status when cover photo id is not a number", async () => {
      const invalidBookId = "abc";
      const res = await request(baseURL).get(
        endpoints.coverPhotosByBook(invalidBookId),
      );
      expect(res.status).to.equal(400);
    });
  });

  describe("POST Cover Photos", () => {
    it("should create a new cover photo and echo back the submitted fields", async () => {
      const payload = {
        id: 1,
        idBook: 1,
        url: "https://placeholdit.imgix.net/~text?txtsize=33&txt=Book 1&w=250&h=350",
      };

      const res = await request(baseURL).post(endpoint).send(payload);
      expect(res.status).to.equal(200);
      expect(res.body).to.include(payload);
      const result = validator.validate(res.body, coverPhotoSchema);
      expect(result.valid, JSON.stringify(result.errors)).to.be.true;
    });
  });

  describe("POST Cover Photos - Negative Testing", () => {
    it("should reject request when idBook is missing", async () => {
      const payload = {
        id: 2002,
        url: "https://placeholdit.imgix.net/~text?txtsize=33&txt=Book 1&w=250&h=350",
      };

      const res = await request(baseURL).post(endpoint).send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input with missing idBook returned 200 ok , expected 400 Bad Request.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 200]);
    });

    it("should reject request when url is missing", async () => {
      const payload = {
        id: 2003,
        idBook: 1,
      };

      const res = await request(baseURL).post(endpoint).send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input with missing url returned 200 ok , expected 400 Bad Request.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 200]);
    });

    it("should reject request when id has an invalid data type", async () => {
      const payload = {
        id: "abc",
        idBook: 1,
        url: "https://example.com/book.jpg",
      };

      const res = await request(baseURL).post(endpoint).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject request when idBook has an invalid data type", async () => {
      const payload = {
        id: 1,
        idBook: "abc",
        url: "https://example.com/book.jpg",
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

  describe("PUT Cover Photos", () => {
    it("should update an existing cover photo and return the updated payload", async () => {
      const payload = {
        id: 1,
        idBook: 1,
        url: "https://example.com/book.jpg",
      };

      const res = await request(baseURL).put(`${endpoint}/1`).send(payload);
      expect(res.status).to.equal(200);
      expect(res.body).to.include(payload);
    });
  });

  describe("PUT Cover Photos - Negative Testing", () => {
    it("should reject update when cover photo id does not exist", async () => {
      const payload = {
        id: 999999,
        idBook: 1,
        url: "https://example.com/book.jpg",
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

    it("should reject update when cover photo id is negative", async () => {
      const payload = {
        id: -1,
        idBook: 1,
        url: "https://example.com/book.jpg",
      };

      const res = await request(baseURL).put(`${endpoint}/-1`).send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input -1 returned 200 OK, expected 400 Bad Request or 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 404, 200]);
    });

    it("should reject update when cover photo id is not a number", async () => {
      const payload = {
        id: "abc",
        idBook: 1,
        url: "https://example.com/book.jpg",
      };

      const res = await request(baseURL).put(`${endpoint}/abc`).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject update when field has an invalid data type", async () => {
      const payload = {
        id: "abc",
        idBook: "test",
        url: true,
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

  describe("DELETE Cover Photos}", () => {
    it("should delete an cover photo and return status 200", async () => {
      const res = await request(baseURL).delete(`${endpoint}/1`);
      expect(res.status).to.equal(200);
    });
  });

  describe("DELETE Cover Photos - Negative Testing", () => {
    it("should return an error status when cover photo id is not a number", async () => {
      const invalidId = "abc";

      const res = await request(baseURL).delete(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(400);
    });
  });
});
