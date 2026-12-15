import type { Access } from 'payload'

export const loggedIn: Access = ({ req }) => Boolean(req.user)
export const anyone: Access = () => true
