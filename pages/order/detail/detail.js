// pages/order/detail/detail.js
const util=require('../../../utils/util.js')
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    
    cartList:[],
    sumMonney: 0,
    cutMonney: 0,
    note: '',
    max: '20',
    taken: false,
    orderCode:'',
    ordertime:'',
  
  },  
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    var cartList=wx.getStorageSync('cartList')
    var note=wx.getStorageSync('note')
    var time=util.formatTime(new Date())
     // 计算总价
     var sum = 0;
     for (var i in cartList) {
       sum += cartList[i].price * cartList[i].number
     }
     if(sum>50){
       sum-=10
     }
     this.setData({
       
       cartList:cartList,
       sumMonney:sum,
       note:note,
       orderCode:Code(),
       ordertime:time,
     })
     //生成时间戳+6位随机数的订单号
    function Code() {
      let orderCode='';
      for(var i=0;i<6;i++){
        orderCode+=Math.floor(Math.random()*10);
      }
      //时间戳
      orderCode='D'+Date.parse(new Date())+orderCode;
      return orderCode
    }
  },  
  gostart: function() {
    wx.navigateTo({
      url: '../../index/index',
    })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})