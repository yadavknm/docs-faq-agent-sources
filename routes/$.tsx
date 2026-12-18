import {
  isRouteErrorResponse,
  type LoaderFunction,
  useRouteError,
} from "react-router"

import {NotFound} from "@qui/mdx-docs"

export const loader: LoaderFunction = () => {
  return new Response("Not Found", {status: 404})
}

export function ErrorBoundary() {
  const error = useRouteError()
  console.debug(error)
  return (
    <h1>
      {isRouteErrorResponse(error) ? (
        <NotFound />
      ) : error instanceof Error ? (
        error.message
      ) : (
        "Unknown Error"
      )}
    </h1>
  )
}

export default () => null
