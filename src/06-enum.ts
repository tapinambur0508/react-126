enum Status {
  Active,
  Paused,
  Deleted,
  Disabled,
}

const status: Status = Status.Active;
console.log(status); // 0

enum PrivacyLevel {
  Private = "Private",
  Public = "Public",
}

const privacyLevel1: PrivacyLevel = PrivacyLevel.Public;
console.log(privacyLevel1); // Public

const privacyLevel2: PrivacyLevel = "Private"; // Error

enum StatusCode {
  Success = 200,
  NotFound = 404,
  BadRequest = 400,
}

const statusCode: StatusCode = StatusCode.NotFound;
console.log(statusCode); // 404
