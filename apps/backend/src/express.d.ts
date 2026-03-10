import { JWTPayload } from './lib/types/payload';

declare global {
  namespace Express {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface User extends JWTPayload {}
  }
}
