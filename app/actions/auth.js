"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { getUsersCollection } from "@/utils/mongodb";
import { createSessionCookie, deleteSessionCookie } from "@/utils/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeRedirectPath(value) {
  // Only allow same-site relative paths, to avoid open redirects.
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/dashboard";
}

export async function signUp(prevState, formData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!name) return { error: "Please enter your name.", email, name };
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid email.", email, name };
  if (password.length < 8)
    return { error: "Password must be at least 8 characters.", email, name };

  const users = await getUsersCollection();
  const passwordHash = await bcrypt.hash(password, 12);

  let userId;
  try {
    const result = await users.insertOne({
      name,
      email,
      passwordHash,
      createdAt: new Date(),
    });
    userId = result.insertedId.toString();
  } catch (err) {
    if (err?.code === 11000)
      return { error: "An account with this email already exists.", email, name };
    throw err;
  }

  await createSessionCookie({ userId, email, name });
  redirect(safeRedirectPath(formData.get("redirectTo")));
}

export async function signIn(prevState, formData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const users = await getUsersCollection();
  const user = await users.findOne({ email });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) return { error: "Incorrect email or password.", email };

  await createSessionCookie({
    userId: user._id.toString(),
    email: user.email,
    name: user.name,
  });
  redirect(safeRedirectPath(formData.get("redirectTo")));
}

export async function signOut(formData) {
  await deleteSessionCookie();
  const to = formData?.get?.("redirectTo");
  redirect(to ? safeRedirectPath(to) : "/sign-in");
}
