export { JsonRpcError, EthereumProviderError } from './classes.js';
export {
  dataHasCause,
  serializeCause,
  serializeError,
  getMessageFromCode,
} from './utils.js';
export type {
  DataWithOptionalCause,
  OptionalDataWithOptionalCause,
} from './utils.js';
export { rpcErrors, providerErrors } from './errors.js';
export type {
  CustomErrorArg,
  EthereumErrorOptions,
  JsonRpcErrorsArg,
  ServerErrorOptions,
} from './errors.js';
export { errorCodes } from './error-constants.js';
