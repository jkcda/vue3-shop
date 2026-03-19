<script setup>
import { getCheckInfoAPI, createOrderAPI, createAddressAPI } from "@/apis/checkout"
import { onMounted,ref } from "vue"
import {useCartStore} from '@/stores/cartStore'
import { useRouter } from "vue-router"
const router = useRouter()
const cartStore = useCartStore()
const checkInfo = ref({})  
const curAddress = ref({})
const showDialog = ref(false)
const showDialog1 = ref(false)
const currentCartList = ref([])
// 添加地址表单
const form = ref({
  receiver: '',      // 收货人-姓名
  contact: '',       // 收货人-联系方式
  provinceCode: '',  // 省份编码
  cityCode: '',      // 城市编码
  countyCode: '',    // 地区编码
  address: '',       // 详细地址
  postalCode: '',    // 邮政编码
  addressTags: '',   // 地址标签（多个用逗号分割）
  isDefault: 0,      // 是否默认地址 0-是，1-不是
  fullLocation: ''   // 完整地址（由地区选择器自动生成）
})
const getcurrentCartList = ()=>{
     currentCartList.value = cartStore.cartList.filter(item => item.selected)
     console.log(1112,currentCartList.value)
     
}
const getCheckInfo = async ()=>{
    const res = await getCheckInfoAPI()
    checkInfo.value = res.data.result  
    const item = checkInfo.value.userAddresses.find(item => item.isDefault === 0)
    console.log(111,checkInfo.value)
    curAddress.value = item
}
const activeAddress = ref({})
// 地区选择 - 注释掉，不再需要
// const selectedRegion = ref([])
// 存储完整的地区选项数据（用于获取名称） - 注释掉，不再需要
// // 地址标签相关
const addressTags = ref([])
const inputVisible = ref(false)
const inputValue = ref('')
const InputRef = ref(null)
//切换地址
const switchAddress = (item)=>{
    console.log(211,item)
    activeAddress.value = item
    //console.log(activeAddress.value)
    
}


// 添加地址标签
const showInput = () => {
  inputVisible.value = true
  setTimeout(() => {
    InputRef.value?.focus()
  }, 100)
}

const handleInputConfirm = () => {
  if (inputValue.value) {
    addressTags.value.push(inputValue.value)
    form.value.addressTags = addressTags.value.join(',')
  }
  inputVisible.value = false
  inputValue.value = ''
}

const handleCloseTag = (tag) => {
  addressTags.value = addressTags.value.filter(t => t !== tag)
  form.value.addressTags = addressTags.value.join(',')
}

//添加地址
const handleAddAddress = async () => {
  // 验证必填字段
  if (!form.value.receiver || !form.value.contact) {
    alert('请填写收货人和联系方式')
    return
  }
  
  if (!form.value.provinceCode || !form.value.cityCode || !form.value.countyCode) {
    alert('请填写省份编码、城市编码、地区编码')
    return
  }
  
  if (!form.value.fullLocation) {
    alert('请填写完整地址')
    return
  }
  
  if (!form.value.address) {
    alert('请填写详细地址')
    return
  }
  
  // 将地址标签数组转为逗号分隔的字符串
  form.value.addressTags = addressTags.value.join(',')
  
  console.log('提交地址数据:', form.value)
  
  // 调用添加地址 API
  const res = await createAddressAPI(form.value)
  console.log('创建成功:', res)
  
  showDialog1.value = false
  // 刷新地址列表
  await getCheckInfo()
  // 重置表单
  resetForm()
}

// 重置表单
const resetForm = () => {
  form.value = {
    receiver: '',
    contact: '',
    provinceCode: '',
    cityCode: '',
    countyCode: '',
    address: '',
    postalCode: '',
    addressTags: '',
    isDefault: 0,
    fullLocation: ''
  }
  addressTags.value = []
}

const confirm = ()=>{
    curAddress.value = activeAddress.value
    showDialog.value = false
    activeAddress.value={}
}
//删除购物车中已经勾选的商品
const delCart = ()=>{
    currentCartList.value.forEach((item) => {
        cartStore.delCart(item.skuId)
    })
}
//创建订单
const submitOrder = async ()=>{
    const res = await createOrderAPI({
            deliveryTimeType:1,
            payType:1,
            payChannel:1,
            buyerMessage:'',
            goods:currentCartList.value.map(item =>{
              return {
                skuId:item.skuId,
                count: item.count  // ✅ 使用当前商品的购买数量
              }
            }),
            addressId:curAddress.value.id
        })
        const orderId = res.data.result.id
        router.push({
            path:'/pay',
            query:{
               id:orderId
            }
        })
        delCart()
    }
onMounted(()=>{
    getCheckInfo()
    getcurrentCartList()
})
 // 订单对象


</script>

<template>
  <div class="xtx-pay-checkout-page">
    <div class="container">
      <div class="wrapper">
        <!-- 收货地址 -->
        <h3 class="box-title">收货地址</h3>
        <div class="box-body">
          <div class="address">
            <div class="text">
              <div class="none" v-if="!curAddress">您需要先添加收货地址才可提交订单。</div>
              <ul v-else>
                <li><span>收<i />货<i />人：</span>{{ curAddress.receiver }}</li>
                <li><span>联系方式：</span>{{ curAddress.contact }}</li>
                <li><span>收货地址：</span>{{ curAddress.fullLocation }} {{ curAddress.address }}</li>
              </ul>
            </div>
            <div class="action">
              <el-button size="large" @click="showDialog = true">切换地址</el-button>
              <el-button size="large" @click="showDialog1 = true">添加地址</el-button>
            </div>
          </div>
        </div>
        <!-- 商品信息 -->
        <h3 class="box-title">商品信息</h3>
        <div class="box-body">
          <table class="goods">
            <thead>
              <tr>
                <th width="520">商品信息</th>
                <th width="170">单价</th>
                <th width="170">数量</th>
                <th width="170">小计</th>
                <th width="170">实付</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in currentCartList" :key="i.id">
                <td>
                  <a href="javascript:;" class="info">
                    <img :src="i.picture" alt="">
                    <div class="right">
                      <p>{{ i.name }}</p>
                      <p>{{ i.attrsText }}</p>
                    </div>
                  </a>
                </td>
                <td>&yen;{{ i.price }}</td>
                <td>{{ i.count }}</td>
                <td>&yen;{{ i.count * i.price }}</td>
                <td>&yen;{{ i.count * i.price }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- 配送时间 -->
        <h3 class="box-title">配送时间</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">不限送货时间：周一至周日</a>
          <a class="my-btn" href="javascript:;">工作日送货：周一至周五</a>
          <a class="my-btn" href="javascript:;">双休日、假日送货：周六至周日</a>
        </div>
        <!-- 支付方式 -->
        <h3 class="box-title">支付方式</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">在线支付</a>
          <a class="my-btn" href="javascript:;">货到付款</a>
          <span style="color:#999">货到付款需付5元手续费</span>
        </div>
        <!-- 金额明细 -->
        <h3 class="box-title">金额明细</h3>
        <div class="box-body">
          <div class="total">
            <dl>
              <dt>商品件数：</dt>
              <dd>{{ cartStore.allCount }}件</dd>
            </dl>
            <dl>
              <dt>商品总价：</dt>
              <dd>¥{{ cartStore.allPrice }}</dd>
            </dl>
            <dl>
              <dt>运<i></i>费：</dt>
              <dd>¥{{ checkInfo.summary?.postFee.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>应付总额：</dt>
              <dd class="price">{{ cartStore.allPrice + Number(checkInfo.summary?.postFee.toFixed(2)) }}</dd>
            </dl>
          </div>
        </div>
        <!-- 提交订单 -->
        <div class="submit">
          <el-button type="primary" size="large" @click="submitOrder">提交订单</el-button>
        </div>
      </div>
    </div>
  </div>
  <!-- 切换地址 -->
<el-dialog title="切换收货地址" v-model="showDialog" width="30%" center>
    <div class="addressWrapper">
        <div class="text item" :class="{active:activeAddress.id === item.id}" @click="switchAddress(item)" v-for="item in checkInfo.userAddresses"  :key="item.id">
        <ul>
        <li><span>收<i />货<i />人：</span>{{ item.receiver }} </li>
        <li><span>联系方式：</span>{{ item.contact }}</li>
        <li><span>收货地址：</span>{{ item.fullLocation + item.address }}</li>
        </ul>
        </div>
    </div>
    <template #footer>
    <span class="dialog-footer">
      <el-button>取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </span>
    </template>
</el-dialog>
<!-- 添加地址 -->
 <el-dialog title="添加收货地址" v-model="showDialog1" width="30%" center>
    <div>
    <el-form :model="form" label-width="auto" style="max-width: 600px">
      <el-form-item label="收货人">
        <el-input v-model="form.receiver" placeholder="请输入收货人姓名" />
      </el-form-item>
      <el-form-item label="联系方式">
        <el-input v-model="form.contact" placeholder="请输入手机号码" maxlength="11" />
      </el-form-item>
      <el-form-item label="省份编码">
        <el-input v-model="form.provinceCode" placeholder="请输入省份编码" />
      </el-form-item>
      <el-form-item label="城市编码">
        <el-input v-model="form.cityCode" placeholder="请输入城市编码" />
      </el-form-item>
      <el-form-item label="地区编码">
        <el-input v-model="form.countyCode" placeholder="请输入地区编码" />
      </el-form-item>
      <el-form-item label="完整地址">
        <el-input v-model="form.fullLocation" placeholder="请输入完整地址（如：北京市北京市东城区）" />
      </el-form-item>
      <el-form-item label="详细地址">
        <el-input 
          v-model="form.address" 
          type="textarea" 
          placeholder="请输入详细地址"
          :rows="3"
        />
      </el-form-item>
      <el-form-item label="邮政编码">
        <el-input v-model="form.postalCode" placeholder="请输入邮政编码" maxlength="6" />
      </el-form-item>
      <el-form-item label="地址标签">
        <el-tag
          v-for="tag in addressTags"
          :key="tag"
          closable
          :disable-transitions="false"
          @close="handleCloseTag(tag)"
          style="margin-right: 5px; margin-bottom: 5px;"
        >
          {{ tag }}
        </el-tag>
        <el-input
          v-if="inputVisible"
          ref="InputRef"
          v-model="inputValue"
          style="width: 150px; vertical-align: top;"
          size="small"
          @keyup.enter="handleInputConfirm"
          @blur="handleInputConfirm"
        />
        <el-button v-else class="button-new-tag" size="small" @click="showInput">
          + 添加标签
        </el-button>
      </el-form-item>
      <el-form-item label="设为默认">
        <el-radio-group v-model="form.isDefault">
          <el-radio :value="0">是</el-radio>
          <el-radio :value="1">否</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    </div>
    <template #footer>
    <span class="dialog-footer">
      <el-button @click="showDialog1 = false">取消</el-button>
      <el-button type="primary" @click="handleAddAddress">确定</el-button>
    </span>
    </template>
</el-dialog>
</template>
  <!-- 添加地址 -->
   

<style scoped lang="scss">
@use 'sass:color';

.xtx-pay-checkout-page {
  margin-top: 20px;

  .wrapper {
    background: #fff;
    padding: 0 20px;

    .box-title {
      font-size: 16px;
      font-weight: normal;
      padding-left: 10px;
      line-height: 70px;
      border-bottom: 1px solid #f5f5f5;
    }

    .box-body {
      padding: 20px 0;
    }
  }
}

.address {
  border: 1px solid #f5f5f5;
  display: flex;
  align-items: center;

  .text {
    flex: 1;
    min-height: 90px;
    display: flex;
    align-items: center;

    .none {
      line-height: 90px;
      color: #999;
      text-align: center;
      width: 100%;
    }

    >ul {
      flex: 1;
      padding: 20px;

      li {
        line-height: 30px;

        span {
          color: #999;
          margin-right: 5px;

          >i {
            width: 0.5em;
            display: inline-block;
          }
        }
      }
    }

    >a {
      color: $xtxColor;
      width: 160px;
      text-align: center;
      height: 90px;
      line-height: 90px;
      border-right: 1px solid #f5f5f5;
    }
  }

  .action {
    width: 420px;
    text-align: center;

    .btn {
      width: 140px;
      height: 46px;
      line-height: 44px;
      font-size: 14px;

      &:first-child {
        margin-right: 10px;
      }
    }
  }
}

.goods {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  .info {
    display: flex;
    text-align: left;

    img {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }

    .right {
      line-height: 24px;

      p {
        &:last-child {
          color: #999;
        }
      }
    }
  }

  tr {
    th {
      background: #f5f5f5;
      font-weight: normal;
    }

    td,
    th {
      text-align: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;

      &:first-child {
        border-left: 1px solid #f5f5f5;
      }

      &:last-child {
        border-right: 1px solid #f5f5f5;
      }
    }
  }
}

.my-btn {
  width: 228px;
  height: 50px;
  border: 1px solid #e4e4e4;
  text-align: center;
  line-height: 48px;
  margin-right: 25px;
  color: #666666;
  display: inline-block;

  &.active,
  &:hover {
    border-color: $xtxColor;
  }
}

.total {
  dl {
    display: flex;
    justify-content: flex-end;
    line-height: 50px;

    dt {
      i {
        display: inline-block;
        width: 2em;
      }
    }

    dd {
      width: 240px;
      text-align: right;
      padding-right: 70px;

      &.price {
        font-size: 20px;
        color: $priceColor;
      }
    }
  }
}

.submit {
  text-align: right;
  padding: 60px;
  border-top: 1px solid #f5f5f5;
}

.addressWrapper {
  max-height: 500px;
  overflow-y: auto;
}

.text {
  flex: 1;
  min-height: 90px;
  display: flex;
  align-items: center;

  &.item {
    border: 1px solid #f5f5f5;
    margin-bottom: 10px;
    cursor: pointer;

    &.active,
    &:hover {
      border-color: $xtxColor;
      background: color.adjust($xtxColor, $lightness: 50%);
    }

    >ul {
      padding: 10px;
      font-size: 14px;
      line-height: 30px;
    }
  }
}
</style>