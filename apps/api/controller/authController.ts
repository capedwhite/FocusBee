import { FastifyRequest, FastifyReply } from 'fastify';
import { hash, verify } from 'argon2';
import { db } from '../prisma/prismaInstance';
import { SignupSchema, LoginSchema, type SignupRequest, type LoginRequest, type AuthResponse } from '../types/authschema';
import { ZodError } from 'zod';

export const signup = async (request: FastifyRequest<{ Body: SignupRequest }>, reply: FastifyReply) => {
  try {
    // Validate request body
    const body = SignupSchema.parse(request.body);

    // Check if email already exists
    const existingUser = await db.user.findUnique({
      where: { email: body.email },
    });

    if (existingUser) {
      return reply.status(409).send({
        error: 'Email already registered',
      });
    }

    // Hash password
    const passwordHash = await hash(body.password);

    // Create user
    const user = await db.user.create({
      data: {
        email: body.email,
        displayName: body.fullName,
        passwordHash,
      },
    });

    // Generate JWT token
    const token = request.server.jwt.sign(
      {
        userId: user.id,
        displayName: user.displayName,
        email: user.email,
        role: user.role,
      },
      { expiresIn: '7d' }
    );

reply.setCookie("token", token, {
  httpOnly: true,      // JS cannot access it (security)
  secure: false,       // true in production (HTTPS only)
  sameSite: "lax",     // prevents CSRF
  path: "/",
  maxAge: 7 * 24 * 60 * 60, // 7 days
})
    const response: AuthResponse = {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      },
      token,
    };

    return reply.status(201).send({message:"SignUp Sucessful", response});
  } catch (error: any) {
    if (error.name instanceof ZodError) {
      console.log(error.errors)
      return reply.status(400).send({
        error: 'Validation error',
        details: error.errors,
      });
    }

    console.error('Signup error:', error);
    return reply.status(500).send({
      error: 'Internal server error',
    });
  }
};

export const login = async (request: FastifyRequest<{ Body: LoginRequest }>, reply: FastifyReply) => {
  try {
    // Validate request body
    const body = LoginSchema.parse(request.body);

    // Find user by email (supporting email login)
    // If needed, you can also support username by checking displayName
    const user = await db.user.findUnique({
      where: { email: body.email },
    });

    if (!user || user.deletedAt) {
      return reply.status(401).send({
        error: 'Invalid email',
      });
    }

    // Verify password
    const isValidPassword = await verify(user.passwordHash, body.password);

    if (!isValidPassword) {
      return reply.status(401).send({
        error: 'Invalid  password',
      });
    }

    // Generate JWT token
    const token = request.server.jwt.sign(
      {
        userId: user.id,
        displayName: user.displayName,
        email: user.email,
        role: user.role,
      },
      { expiresIn: '7d' }
    );

reply.setCookie("token", token, {
  httpOnly: true,      // JS cannot access it (security)
  secure: false,       // true in production (HTTPS only)
  sameSite: "lax",     // prevents CSRF
  path: "/",
  maxAge: 7 * 24 * 60 * 60, // 7 days
})
    const response: AuthResponse = {
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      },
      token,
    };

    return reply.send({message:"Login Successful", response});
  } catch (error: any) {
    if (error.name instanceof ZodError) {
      return reply.status(400).send({
        error: 'Validation error',
        details: error.errors,
      });
    }

    console.error('Login error:', error);
    return reply.status(500).send({
      error: 'Internal server error',
    });
  }
};
export const me = async (request: FastifyRequest, reply: FastifyReply) => {
  console.log("User from JWT:", request.user) // Debug log to check the user object
return{
  user: request.user
}
}

