# EthExplorer (In Progress)

![EthExplorer Screenshot](http://i.imgur.com/NHFYq0x.png)

##License

GPL (see LICENSE)

##Installation

Install [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git "Git installation") if you haven't already

Clone the repo

`git clone https://github.com/etherparty/explorer`

Download [Nodejs and npm](https://docs.npmjs.com/getting-started/installing-node "Nodejs install") if you don't have them

**修改点 1**：建议安装 Node.js LTS 版本（避免高版本兼容性问题），安装后重启计算机验证环境

Start the program. All dependencies will be automatically downloaded

`npm start`

Then visit http://localhost:8000 in your browser of choice. You might get an error message:

`geth --rpc --rpccorsdomain "http://localhost:8000"`

Install [geth](https://github.com/ethereum/go-ethereum/wiki/Building-Ethereum "Geth install") if you don't already have it, then run the above command.

**修改点 2**：使用以下增强的 geth 启动命令（适配私有链 + 完整 RPC 权限）：

geth --datadir data2 --networkid 8333 --rpc --rpcaddr "0.0.0.0" --rpcport 8546 --rpccorsdomain "*" --rpcapi "eth,net,web3,personal,txpool,miner,admin" --http --http.addr "0.0.0.0" --http.port 8546 --http.corsdomain "*" --http.api "eth,net,web3,personal,txpool,miner,admin" --port 30302 --syncmode full --nodiscover --maxpeers 100 --allow-insecure-unlock console

Then refresh the page in your browser 

**修改点 3**：源代码端口适配（默认 8545→8546）

**修改点 4**：依赖版本调整

1.打开项目`package.json`，将`web3`依赖版本从`~0.20.7`修改为`0.20.6`

2.降级`http-server`版本以兼容高版本 Node.js：

"dependencies": {  "http-server": "^0.12.3",  "web3": "0.20.6" }

**修改点 5**：手动补充缺失依赖

1.安装 jQuery 依赖（解决前端报错）：

npm install jquery --save

2.手动安装 Bootstrap 3.3.5（绕过 bower 网络限制）：

下载 Bootstrap 3.3.5 压缩包，解压后将`dist`目录复制到项目`bower_components/bootstrap/`下

注释 / 删除`package.json`中与 bower 相关的`postinstall`脚本（避免自动安装报错）

**修改点 6**：Node.js 版本兼容处理

