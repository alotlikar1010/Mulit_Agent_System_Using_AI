import proxy from 'express-http-proxy'
export const proxyWithHeader = (serviceUrl) => {
    if (!serviceUrl) {
        throw new Error("Proxy target URL is missing. Check the gateway service URLs in backend/gateway/.env.", serviceUrl);
    }

    return proxy(serviceUrl, {
        proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
            if (srcReq.user) {
                proxyReqOpts.headers["x-user-id"] = srcReq.user.userId
            }
            return proxyReqOpts;
        }

    })
}
