const logger = console;
import { config } from "./config";
import { getToken } from "./localstorage";

const getRequest = async (path) => {
logger.debug(`>>> Entering getRequest(path=${path})`); const _start = Date.now();
  // console.log(getToken())
  try {
    const params = {
      method: "GET",
      headers: {
        Authorization: "Bearer " + getToken(),
      },
    };
    const res = await fetch(config.baseURL + path, params);
    console.log({ res });
    const data = await res.text();
    return { statusCode: res.status, data };
  } catch (e) {
    console.error(`error in get Request (${path}) :- `, e);
	logger.info(`getRequest(path=${path}): API call took ${Date.now() - _start} ms`);
	logger.debug(`<<< Exiting getRequest(path=${path})`);
    return { statusCode: 400, data: [] };
  }
};

const postRequest = async (path, body) => {
logger.debug(`>>> Entering postRequest(path=${path},body=${body})`); const _start = Date.now();
  try {
    const params = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify(body),
    };

    const res = await fetch(config.baseURL + path, params);
    // console.log(res)

    const data = await res.text();
    // console.log({data})
	logger.info(`postRequest(path=${path}, body=${body}): API call took ${Date.now() - _start} ms`);
	logger.debug(`<<< Exiting postRequest(path=${path},body=${body})`);
    return { statusCode: res.status, data };
  } catch (e) {
    console.log(`error in post Request (${path}) :- `, e);
  }
};

const DeleteRequest = async (path) => {
logger.debug(`>>> Entering DeleteRequest(path=${path})`); const _start = Date.now();
  try {
    const params = {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
    };

    const res = await fetch(config.baseURL + path, params);

    const data = await res.text();
	logger.info(`DeleteRequest(path=${path}): API call took ${Date.now() - _start} ms`);
	logger.debug(`<<< Exiting DeleteRequest(path=${path})`);
    return { statusCode: res.status, data };
  } catch (e) {
    console.log(`error in Delete Request (${path}) :- `, e);
  }
};

const putRequest = async (path, body) => {
logger.debug(`>>> Entering putRequest(path=${path},body=${body})`); const _start = Date.now();
  try {
    const params = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify(body),
    };

    const res = await fetch(config.baseURL + path, params);

    const data = await res.text();
	logger.info(`putRequest(path=${path}, body=${body}): API call took ${Date.now() - _start} ms`);
	logger.debug(`<<< Exiting putRequest(path=${path},body=${body})`);
    return { statusCode: res.status, data };
  } catch (e) {
    console.log(`error in PUT Request (${path}) :- `, e);
  }
};

export const Api = {
  getRequest,
  postRequest,
  DeleteRequest,
  putRequest,
};
