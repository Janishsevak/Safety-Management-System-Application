"use server"

export async function formAction(data: FormData) {
  const searchdata = data.get("searchdata")?.valueOf();
  return searchdata;
}

export async function formActionCAPA(data: FormData) {
//   const searchdata = data.get("searchdata")?.valueOf();
//   const filter = data.get("filter")?.valueOf();
//   return { searchdata, filter };
}
