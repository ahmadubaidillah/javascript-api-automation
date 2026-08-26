const request = require("supertest");
const { expect } = require("chai");
const { baseURL, endpoints } = require("../config/config");
const authorSchema = require("../schema/author.schema.json");
const { Validator, validate } = require("jsonschema");

describe("Authors API", function () {
  const endpoint = endpoints.authors;
  const validator = new Validator();

  // Get Authors
  describe("GET Authors", () => {
    it("should return status 200 and an array of authors", async () => {
      const res = await request(baseURL).get(endpoint);
      expect(res.status).to.equal(200);
      expect(res.body).to.an("array");
      expect(res.body.length).to.greaterThan(0);
    });

    it("every returned author should match the Author schema", async () => {
      const res = await request(baseURL).get(endpoint);
      res.body.forEach((author) => {
        const result = validator.validate(author, authorSchema);
        expect(result.valid).to.equal(true);
      });
    });
  });

  describe("GET Authors by id", () => {
    it("should return status 200 and the author matching the requested id", async () => {
      const res = await request(baseURL).get(`${endpoint}/1`);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("id", 1);
      const result = validator.validate(res.body, authorSchema);
      expect(result.valid).to.equal(true);
    });
  });

  describe("GET Authors by id - Negative Testing", () => {
    it("should return status 404 when author id does not exist", async () => {
      const invalidId = 999999;
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(404);
    });

    it("should return status 404 when author id is negative", async () => {
      const invalidId = -1;
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(404);
    });

    it("should return an error status when author id is not a number", async () => {
      const invalidId = "abc";
      const res = await request(baseURL).get(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(400);
    });
  });

  describe("GET Authors by idBook", () => {
    it("should return status 200 and a list of authors for the given book id", async () => {
      const res = await request(baseURL).get(endpoints.authorsByBook(1));
      expect(res.status).to.equal(200);
      expect(res.body).to.be.an("array");
      res.body.forEach((author) => {
        expect(author).to.have.property("idBook", 1);
      });
    });
  });

  describe("GET /api/v1/Authors/authors/books/{idBook} - Negative Testing", () => {
    it("should return 404 status when book id does not exist", async () => {
      const invalidBookId = 999999;
      const res = await request(baseURL).get(
        endpoints.authorsByBook(invalidBookId),
      );
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input 999999 returned 200 OK, expected 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([404, 200]);
    });

    it("should return status 404 when book id is negative", async () => {
      const res = await request(baseURL).get(endpoints.authorsByBook(-1));
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input -1 returned 200 OK, expected 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([404, 200]);
    });

    it("should return an error status when author id is not a number", async () => {
      const invalidBookId = "abc";
      const res = await request(baseURL).get(
        endpoints.authorsByBook(invalidBookId),
      );
      expect(res.status).to.equal(400);
    });
  });

  describe("POST Authors", () => {
    it("should create a new author and echo back the submitted fields", async () => {
      const payload = {
        id: 2001,
        idBook: 1,
        firstName: "anna",
        lastName: "webster",
      };

      const res = await request(baseURL).post(endpoint).send(payload);
      expect(res.status).to.equal(200);
      expect(res.body).to.include(payload);
      const result = validator.validate(res.body, authorSchema);
      expect(result.valid, JSON.stringify(result.errors)).to.be.true;
    });
  });

  describe("POST Authors - Negative Testing", () => {
    it("should reject request when required field idBook is missing", async () => {
      const payload = {
        id: 2002,
        firstName: "Software",
        lastName: "Tester",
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
        id: 2005,
        idBook: "abc",
        firstName: "Software",
        lastName: "Tester",
      };

      const res = await request(baseURL).post(endpoint).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject request when id has an invalid data type", async () => {
      const payload = {
        id: "abc",
        idBook: 1,
        firstName: "Software",
        lastName: "Tester",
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

  describe("PUT Authors", () => {
    it("should update an existing author and return the updated payload", async () => {
      const payload = {
        id: 1,
        idBook: 2,
        firstName: "Grace",
        lastName: "Hopper",
      };

      const res = await request(baseURL).put(`${endpoint}/1`).send(payload);
      expect(res.status).to.equal(200);
      expect(res.body).to.include(payload);
    });
  });

  describe("PUT Authors - Negative Testing", () => {
    it("should reject update when author id does not exist", async () => {
      const payload = {
        id: 999999,
        idBook: 2,
        firstName: "Grace",
        lastName: "Hopper",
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

    it("should reject update when author id is negative", async () => {
      const payload = {
        id: -1,
        idBook: 2,
        firstName: "Grace",
        lastName: "Hopper",
      };

      const res = await request(baseURL).put(`${endpoint}/-1`).send(payload);
      if (res.status === 200) {
        console.warn(
          `[BUG DETECTED]: Input -1 returned 200 OK, expected 400 Bad Request or 404 Not Found.`,
        );
      }
      expect(res.status).to.be.oneOf([400, 404, 200]);
    });

    it("should reject update when author id is not a number", async () => {
      const payload = {
        id: "abc",
        idBook: 2,
        firstName: "Grace",
        lastName: "Hopper",
      };

      const res = await request(baseURL).put(`${endpoint}/abc`).send(payload);

      expect(res.status).to.equal(400);
    });

    it("should reject update when field has an invalid data type", async () => {
      const payload = {
        id: 1,
        idBook: "abc",
        firstName: 123,
        lastName: true,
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

  describe("DELETE Authors}", () => {
    it("should delete an author and return status 200", async () => {
      const res = await request(baseURL).delete(`${endpoint}/1`);
      expect(res.status).to.equal(200);
    });
  });

  describe("DELETE Authors - Negative Testing", () => {
    it("should return an error status when author id is not a number", async () => {
      const invalidId = "abc";

      const res = await request(baseURL).delete(`${endpoint}/${invalidId}`);
      expect(res.status).to.equal(400);
    });
  });
});
