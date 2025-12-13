

export const NEUTRON_TOKEN_ID = (isMainnet: boolean): string =>
  isMainnet
    ? "886b7721bef42f60c6317d37d8752da8aca01898cae7dae61808c4a14225edc8" 
    : "574dd4d0f56150a9150e6d4d2ba0c2f84e85ed1b218bdf59f561f93d7abb3da1"; 

export const PROTON_TOKEN_ID = (isMainnet: boolean): string =>
  isMainnet
    ? "9944ff273ff169f32b851b96bbecdbb67f223101c15ae143de82b3e7f75b19d2" 
    : "fd2ee52d55fcf235e25a8306139d6e105ac250b8bd6167d7289431765f3e229b"; 

export const NEUTRON_NAME = "GAU";
export const PROTON_NAME = "GAUC";