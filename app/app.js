'use strict';

angular.module('ethExplorer', ['ngRoute','ui.bootstrap'])

.config(['$routeProvider',
    function($routeProvider) {
        $routeProvider.
            when('/', {
                templateUrl: 'views/main.html',
                controller: 'mainCtrl'
            }).
            when('/block/:blockId', {
                templateUrl: 'views/blockInfos.html',
                controller: 'blockInfosCtrl'
            }).
            when('/transaction/:transactionId', {
                templateUrl: 'views/transactionInfos.html',
                controller: 'transactionInfosCtrl'
            }).
            when('/address/:addressId', {
                templateUrl: 'views/addressInfo.html',
                controller: 'addressInfoCtrl'
            }).
            otherwise({
                redirectTo: '/'
            });
    }])
    .run(function($rootScope) {
    var web3 = new Web3();
    // 可配置节点地址（新增：支持远程节点，如 Infura）
    var eth_node_url = $rootScope.ethNodeUrl || 'http://localhost:8546'; 
    web3.setProvider(new web3.providers.HttpProvider(eth_node_url));
    $rootScope.web3 = web3;

    // 新增：3 次重试连接逻辑，避免节点临时未启动导致失败
    function checkGethConnection(retries = 3) {
        if (!web3.isConnected() && retries > 0) {
            setTimeout(() => {
                checkGethConnection(retries - 1);
            }, 1000);
        } else if (!web3.isConnected()) {
            $('#connectwarning').modal({keyboard:false,backdrop:'static'});
            $('#connectwarning').modal('show');
        }
    }
    checkGethConnection();
});