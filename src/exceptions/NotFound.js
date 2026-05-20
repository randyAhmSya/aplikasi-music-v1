import ClientError from "./ClientError.js ";

class NotFound extends ClientError {
    constructor(message) {
        super(message, 404);
        this.name = "NotFound";
    }
}

export default NotFound;
