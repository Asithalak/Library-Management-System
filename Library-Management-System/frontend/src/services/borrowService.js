import api from "./api";

export const issueBook = (data) => api.post("/borrow/issue", data);
export const returnBook = (id) => api.put(`/borrow/return/${id}`);
export const getBorrowHistory = () => api.get("/borrow/all");
