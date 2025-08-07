import type { Request, Response } from 'express';
declare const register: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const login: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const me: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export { register, login, me };
//# sourceMappingURL=authController.d.ts.map