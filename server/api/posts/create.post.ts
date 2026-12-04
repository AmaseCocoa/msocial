import { z } from "zod";
import { auth } from "~~/lib/auth";

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({ headers: event.headers });
  if (!session?.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }
  const bodySchema = z.object({
    content: z.string(),
  });

  const { content } = await readValidatedBody(event, bodySchema.parse);

  
});
