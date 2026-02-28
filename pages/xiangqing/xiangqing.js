// pages/xiangqing/xiangqing.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    listCour:[],
    listData:[],
  },
  onLoad:function(options) {
    console.log("值",options);
    let id = options.id
    wx.cloud.database().collection("indexs")
    .doc(id)
    .get()
    .then(res=>{
      console.log("商品详情请求成功",res);
      this.setData({
        listData:res.data,
      })
    })
    .catch(err=>{
      console.log("商品详情请求失败",err)
    })
  },
    //实时监控textarea值，采用同步的方式存储note值
    listenerTextarea:function(e){
      var note=e.detail.value
      wx.setStorageSync('note', note)
   },
  /**
   * 生命周期函数--监听页面加载
   */
  gostart: function() {
    wx.navigateTo({
      url: '../order/balance/balance',
    })
  },
    //添加
    onAdd: function () {
      const db = wx.cloud.database()
      var that = this;
      db.collection('shopp').add({
        data: {
          brief:that.data.listData.brief,
          name:that.data.listData.name,
          price:that.data.listData.price,
          src:that.data.listData.src,
        },
        success: res => {
          // 在返回结果中会包含新创建的记录的 _id
          this.setData({
            counterId: res._id,
          })
          wx.showToast({
            title: '添加成功',
            icon: 'success',
            duration: 2000,
          })
          console.log('[数据库] [新增记录] 成功，记录 _id: ', res._id)
        },
        fail: err => {
          wx.showToast({
            icon: 'none',
            title: '新增记录失败'
          })
          console.error('[数据库] [新增记录] 失败：', err)
        }
      })
    },
   /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})